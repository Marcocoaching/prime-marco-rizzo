import React, { useState } from 'react';
import {
  ArrowRight,
  Menu,
  X,
  Check,
  MessageCircle,
  Instagram,
  ChevronDown,
  ShieldCheck,
  Dumbbell,
  Award,
  BookOpen,
  Sparkles,
  Calendar,
  Clock,
  Video,
  MapPin,
  FileText,
  Scale,
  Cookie,
} from 'lucide-react';

const WHATSAPP_NUMBER = '393920464137';
const WHATSAPP_DISPLAY = '+39 392 046 4137';
const INSTAGRAM_HANDLE = '@_mr04__';
const INSTAGRAM_URL = 'https://instagram.com/_mr04__';

const COACHING_PLANS = [
  {
    id: 'prime-start',
        name: 'PRIME START',
    subtitle: 'Fondamenta & Avviamento Tecnico',
    description:
      'Il punto di partenza ideale per impostare una struttura di lavoro chiara, sicura e progressiva fin dalla prima settimana.',
    features: [
      'Valutazione iniziale completa su obiettivi, storico e disponibilità',
      'Programma di allenamento personalizzato costruito sulle tue leve',
      'Indicazioni tecniche su esecuzione, tempi e gestione dei carichi',
      'Revisione iniziale per verificare l’adattamento al protocollo',
    ],
    featured: false,
  },
  {
    id: 'prime-program',
        name: 'PRIME PROGRAM',
    subtitle: 'Performance & Ipertrofia',
    description:
      'Programmazione continua orientata alla crescita muscolare e al miglioramento prestativo con monitoraggio costante.',
    features: [
      'Macrociclo strutturato su obiettivi di ipertrofia o performance',
      'Check settimanale con valutazione degli esercizi selezionati',
      'Supporto in chat dedicata negli orari lavorativi',
    ],
    featured: false,
  },
  {
    id: 'prime-coaching',
        name: 'PRIME COACHING',
    subtitle: 'Affiancamento Completo Su Misura',
    description:
      'Il percorso centrale del metodo PRIME: analisi tecnica approfondita, adattamento continuo e dialogo diretto.',
    features: [
      'Programmazione periodizzata su misura aggiornata in base ai feedback',
      'Analisi video dettagliata delle esecuzioni per ottimizzare lo stimolo',
      'Check settimanale strutturato su parametri fisici, carichi e recupero',
      'Supporto prioritario su WhatsApp per dubbi, varianti e gestione settimanale',
    ],
    featured: true,
  },
  {
    id: 'prime-advanced',
        name: 'PRIME ADVANCED',
    subtitle: 'Ottimizzazione Biomeccanica & Carichi',
    description:
      'Pensato per soggetti intermedi e avanzati che richiedono un controllo millimetrico di volume, intensità e fatica.',
    features: [
      'Analisi biomeccanica avanzata nella scelta di angoli e profili di resistenza',
      'Gestione granulare di volume, intensità, deload e picchi di performance',
      'Check ravvicinati con revisione tecnica costante su ogni alzata chiave',
      'Strategia integrata per fasi di costruzione, ricomposizione o definizione',
    ],
    featured: false,
  },
  {
    id: 'prime-elite',
        name: 'PRIME ELITE',
    subtitle: 'Follow-Up 1-to-1 Massima Priorità',
    description:
      'Il massimo livello di personalizzazione e presenza diretta per chi cerca un affiancamento sartoriale senza compromessi.',
    features: [
      'Affiancamento individuale ad altissima frequenza con aggiustamenti in tempo reale',
      'Video-call periodiche di allineamento strategico e analisi tecnica',
      'Analisi illimitata delle esecuzioni e gestione completa della preparazione',
      'Canale diretto prioritario 7 giorni su 7',
    ],
    featured: false,
  },
];

const TRAINING_SERIES = [
  {
    id: 'hypertrophy-6',
    tag: '6 SETTIMANE',
    title: 'HYPERTROPHY 6',
    focus: 'Ipertrofia & Densità Muscolare',
    description:
      'Protocollo ad alta efficienza costruito per massimizzare la tensione meccanica, gestire la fatica sistemica e sbloccare nuovi livelli di crescita.',
    image:
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=80',
    fallback:
      'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'glute-development',
    tag: 'SPECIALIZZAZIONE',
    title: 'GLUTE DEVELOPMENT',
    focus: 'Sviluppo Mirato & Profili di Resistenza',
    description:
      'Programmazione scientifica dedicata all’ipertrofia dei glutei: selezione biomeccanica degli esercizi, progressione dei carichi e lavoro su tutti i piani.',
    image: './IMG_9441.jpg',
    fallback:
      'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'strength-foundation',
    tag: 'FORZA & TECNICA',
    title: 'STRENGTH FOUNDATION',
    focus: 'Progressione Sui Multiarticolari',
    description:
      'Costruzione solida della forza di base attraverso schemi motori puliti, gestione intelligente delle percentuali e incremento progressivo dei massimali.',
    image: './IMG_9442.jpg',
    fallback:
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'upper-body-specialization',
    tag: 'FOCUS UPPER',
    title: 'UPPER BODY SPECIALIZATION',
    focus: 'Dorso, Spalle, Petto & Braccia',
    description:
      'Programma mirato a potenziare proporzioni, ampiezza e spessore della parte superiore con distribuzione ottimale di frequenza e recupero.',
    image:
      'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1000&q=80',
    fallback:
      'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=1000&q=80',
  },
];

const TRANSFORMATIONS = [
  {
    id: 'case-01',
    code: 'CASO 01',
    goal: 'Ipertrofia & Densità',
    detail: 'Incremento dei volumi muscolari, miglioramento delle proporzioni e qualità estetica complessiva.',
    image: './IMG_9446.jpeg',
    fallback:
      'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'case-02',
    code: 'CASO 02',
    goal: 'Ricomposizione Corporea',
    detail: 'Riduzione significativa della massa grassa con mantenimento e incremento del tono muscolare.',
    image: './IMG_9447.jpeg',
    fallback:
      'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'case-03',
    code: 'CASO 03',
    goal: 'Glute Development',
    detail: 'Lavoro mirato su catena posteriore, proiezione dei glutei e rimodellamento degli arti inferiori.',
    image: './IMG_9449.jpeg',
    fallback:
      'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'case-04',
    code: 'CASO 04',
    goal: 'Costruzione Massa Magra',
    detail: 'Progressione strutturata su soggetti ectomorfi con incremento pulito di peso e forza.',
    image: './IMG_9445.jpeg',
    fallback:
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'case-05',
    code: 'CASO 05',
    goal: 'Sviluppo Glutei & Postura',
    detail: 'Ottimizzazione biomeccanica degli esercizi chiave, miglioramento posturale e tono muscolare.',
    image: './IMG_9450.jpeg',
    fallback:
      'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1000&q=80',
  },
];

const FAQS = [
  {
    q: 'Come funziona il Coaching Online nella pratica?',
    a: 'Dopo la consulenza iniziale e l’analisi dei tuoi dati, ricevi la tua programmazione personalizzata con indicazioni chiare su esercizi, serie, ripetizioni, recuperi e progressioni. Ogni settimana effettuiamo il check con aggiornamenti, feedback e analisi dei video delle tue esecuzioni.',
  },
  {
    q: 'Posso iniziare anche se mi alleno da poco o riprendo dopo uno stop?',
    a: 'Assolutamente sì. Il percorso viene calibrato sul tuo livello attuale, sulle tue leve articolari e sulla tua capacità di recupero, partendo dalle basi tecniche per costruire progressioni solide senza bruciare le tappe.',
  },
  {
    q: 'Qual è la differenza tra i Percorsi PRIME e le PRIME Training Series?',
    a: 'I Percorsi PRIME sono programmi 100% personalizzati e cuciti sulla singola persona con affiancamento continuo. Le PRIME Training Series sono invece programmi tematici già strutturati su un obiettivo specifico (forza, ipertrofia, glutei, upper body) per chi cerca un protocollo definito da seguire in autonomia.',
  },
  {
    q: 'È previsto anche un supporto per l’alimentazione?',
    a: 'Il mio lavoro si concentra sulla programmazione dell’allenamento e sulla biomeccanica applicata. Per chi desidera integrare anche un piano nutrizionale strutturato, è attiva una collaborazione diretta con figure professionali abilitate.',
  },
  {
    q: 'Posso svolgere la consulenza sia online che in presenza?',
    a: 'Sì. Nella sezione Prenota puoi scegliere tra Video Call (ideale per il coaching online ovunque ti trovi) oppure consulenza in presenza, indicando fascia oraria e obiettivo.',
  },
];

function ImageWithFallback({ src, fallback, alt, className }) {
  const [imgSrc, setImgSrc] = useState(src);
  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      onError={() => {
        if (imgSrc !== fallback) setImgSrc(fallback);
      }}
    />
  );
}

function LegalModal({ activeTab, setActiveTab }) {
  if (!activeTab) return null;

  const tabs = [
    { id: 'privacy', label: 'Informativa Privacy', icon: ShieldCheck },
    { id: 'cookie', label: 'Cookie Policy', icon: Cookie },
    { id: 'disclaimer', label: 'Disclaimer & Termini', icon: Scale },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Note Legali, Privacy e Disclaimer"
    >
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md"
        onClick={() => setActiveTab(null)}
      />
      <div className="relative z-10 flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#111114] text-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="font-syne font-extrabold text-lg tracking-[0.2em] text-[#FF5500]">
              PRIME
            </span>
            <span className="text-xs uppercase tracking-[0.2em] text-zinc-400">
              • Tutela Legale &amp; Trasparenza
            </span>
          </div>
          <button
            type="button"
            onClick={() => setActiveTab(null)}
            aria-label="Chiudi informativa"
            className="rounded-lg border border-white/15 p-2 text-zinc-300 transition hover:border-[#FF5500] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-white/10 bg-[#08080A]/60 px-6 py-3">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition ${
                activeTab === id
                  ? 'border-[#FF5500] bg-[#FF5500]/15 text-white'
                  : 'border-white/10 bg-white/5 text-zinc-400 hover:text-white'
              }`}
            >
              <Icon className="h-3.5 w-3.5 text-[#FF5500]" />
              {label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="overflow-y-auto px-6 py-6 space-y-5 text-sm text-zinc-300 leading-relaxed">
          {activeTab === 'privacy' && (
            <>
              <div>
                <h3 className="font-oswald text-2xl font-bold uppercase text-white">
                  Informativa sul Trattamento dei Dati Personali
                </h3>
                <p className="mt-1 text-xs text-zinc-400">
                  Ai sensi dell’art. 13 del Regolamento (UE) 2016/679 (GDPR) • Aggiornata al 2026
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="font-bold text-white">1. Titolare del Trattamento</h4>
                  <p className="mt-1">
                    Il Titolare del trattamento è <strong className="text-white">Marco Rizzo</strong>{' '}
                    (Personal Trainer &amp; Coach Online — Palermo / Carini, Italia). Per qualsiasi
                    richiesta relativa alla privacy o all’esercizio dei diritti GDPR è possibile
                    contattare direttamente il Titolare tramite WhatsApp al numero{' '}
                    <strong className="text-white">{WHATSAPP_DISPLAY}</strong> o via messaggio
                    diretto sul profilo Instagram{' '}
                    <strong className="text-white">{INSTAGRAM_HANDLE}</strong>.
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-white">2. Tipologia di Dati Trattati</h4>
                  <ul className="mt-1 list-disc pl-5 space-y-1.5">
                    <li>
                      <strong className="text-white">Dati tecnici di navigazione:</strong> i sistemi
                      informatici e l’infrastruttura di hosting (Vercel Inc.) acquisiscono alcuni
                      dati tecnici necessari alla trasmissione delle pagine web (es. indirizzo IP
                      in log tecnici di sicurezza e richieste per il caricamento dei font
                      tipografici Google Fonts).
                    </li>
                    <li>
                      <strong className="text-white">Dati conferiti volontariamente dall’utente:</strong>{' '}
                      nome, cognome, modalità preferita, percorso/programma selezionato, obiettivo e
                      note inserite nel modulo <em>Prenota</em>.{' '}
                      <strong className="text-white">
                        Questo sito non utilizza database propri né archivia dati su server
                        proprietari:
                      </strong>{' '}
                      la compilazione del modulo genera esclusivamente un messaggio precompilato sul
                      dispositivo dell’utente verso l’applicazione WhatsApp (Meta Platforms Ireland
                      Ltd.).
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold text-white">3. Finalità e Base Giuridica</h4>
                  <p className="mt-1">
                    I dati comunicati volontariamente sono trattati esclusivamente per riscontrare
                    la richiesta di consulenza conoscitiva e gestire l’eventuale attivazione del
                    percorso di allenamento richiesto (art. 6, par. 1, lett. b GDPR), nonché per
                    garantire la sicurezza tecnica della piattaforma (art. 6, par. 1, lett. f GDPR).
                    Eventuali dati relativi allo stato di salute o idoneità fisica non vengono
                    raccolti tramite questo sito, ma gestiti separatamente in sede di anamnesi
                    motoria previo esplicito consenso dell’interessato.
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-white">4. Conservazione e Destinatari</h4>
                  <p className="mt-1">
                    I dati sono conservati esclusivamente per il tempo necessario a evadere la
                    richiesta o per la durata del rapporto di coaching instaurato, e non vengono
                    ceduti, diffusi o comunicati a terzi per finalità commerciali o di marketing.
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-white">5. Diritti dell’Interessato</h4>
                  <p className="mt-1">
                    Ai sensi degli artt. 15–22 del GDPR, l’utente può richiedere in qualsiasi
                    momento l’accesso, la rettifica, la cancellazione dei propri dati o la
                    limitazione del trattamento scrivendo ai recapiti del Titolare, nonché proporre
                    reclamo all’Autorità Garante per la Protezione dei Dati Personali (
                    <em>www.garanteprivacy.it</em>).
                  </p>
                </div>
              </div>
            </>
          )}

          {activeTab === 'cookie' && (
            <>
              <div>
                <h3 className="font-oswald text-2xl font-bold uppercase text-white">
                  Cookie Policy
                </h3>
                <p className="mt-1 text-xs text-zinc-400">
                  In conformità alle Linee Guida del Garante Privacy del 10 giugno 2021
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="font-bold text-white">
                    1. Assenza di Cookie di Profilazione e Tracciamento
                  </h4>
                  <p className="mt-1">
                    Questo sito web <strong className="text-white">non installa né utilizza</strong>{' '}
                    cookie di profilazione, cookie pubblicitari, pixel di tracciamento (es. Meta
                    Pixel) né cookie analitici di tracciamento comportamentale (es. Google
                    Analytics).
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-white">2. Risorse Tecniche Necessarie</h4>
                  <p className="mt-1">
                    La navigazione utilizza esclusivamente risorse tecniche strettamente necessarie
                    all’erogazione del sito tramite l’infrastruttura di hosting (Vercel Inc.) e al
                    caricamento dei caratteri tipografici (Google Fonts). L’eventuale apertura di
                    collegamenti esterni verso WhatsApp o Instagram avviene solo su esplicita azione
                    dell’utente ed è regolata dalle rispettive informative delle piattaforme di
                    destinazione.
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-white">3. Esenzione dal Banner di Consenso</h4>
                  <p className="mt-1">
                    Secondo quanto previsto dal Provvedimento del Garante per la Protezione dei Dati
                    Personali del 10 giugno 2021, i siti che impiegano esclusivamente strumenti
                    tecnici privi di finalità di profilazione o tracciamento non sono tenuti a
                    mostrare il banner di acquisizione del consenso all’ingresso. L’utente può
                    comunque disabilitare o cancellare in ogni momento qualsiasi dato di navigazione
                    dalle impostazioni del proprio browser.
                  </p>
                </div>
              </div>
            </>
          )}

          {activeTab === 'disclaimer' && (
            <>
              <div>
                <h3 className="font-oswald text-2xl font-bold uppercase text-white">
                  Disclaimer Medico-Sportivo &amp; Termini del Servizio
                </h3>
                <p className="mt-1 text-xs text-zinc-400">
                  Condizioni generali di utilizzo e limiti dell’attività professionale
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="font-bold text-white">
                    1. Natura Chinesiologica e Assenza di Prestazioni Sanitarie
                  </h4>
                  <p className="mt-1">
                    I percorsi <strong className="text-white">PRIME</strong> e i protocolli{' '}
                    <strong className="text-white">PRIME Training Series</strong> hanno natura
                    esclusivamente motoria, chinesiologica e di programmazione dell’allenamento
                    sportivo. I contenuti del sito e i programmi forniti{' '}
                    <strong className="text-white">
                      non costituiscono prestazioni mediche, sanitarie, fisioterapiche o
                      riabilitative
                    </strong>
                    , né sostituiscono in alcun modo il parere, la diagnosi o la prescrizione del
                    medico curante o dello specialista.
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-white">
                    2. Idoneità Medico-Sportiva e Responsabilità dell’Utente
                  </h4>
                  <p className="mt-1">
                    Prima di intraprendere qualsiasi programma di esercizio fisico, l’utente è tenuto
                    a sottoporre la propria condizione fisica al giudizio di un medico e a munirsi
                    di regolare certificazione di idoneità alla pratica sportiva (non agonistica o
                    agonistica) in corso di validità. L’utente dichiara di non presentare patologie,
                    infortuni o controindicazioni all’attività fisica e si assume la piena
                    responsabilità della corretta esecuzione degli esercizi svolti in autonomia.
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-white">
                    3. Distinzione Professionale sull’Ambito Nutrizionale
                  </h4>
                  <p className="mt-1">
                    Marco Rizzo si occupa esclusivamente della programmazione dell’allenamento e
                    della biomeccanica applicata;{' '}
                    <strong className="text-white">
                      non elabora diete, prescrizioni alimentari né piani nutrizionali clinici
                    </strong>
                    . L’eventuale <em>Assistenza Alimentare Integrata</em> indicata nei percorsi è
                    svolta esclusivamente da professionisti sanitari autonomi regolarmente iscritti
                    al relativo Albo professionale (Biologi Nutrizionisti / Medici).
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-white">
                    4. Variabilità dei Risultati (Sezione Prima e Dopo)
                  </h4>
                  <p className="mt-1">
                    Le trasformazioni e i casi mostrati nella sezione <em>Prima e Dopo</em>{' '}
                    documentano risultati reali raggiunti da singoli clienti nell’ambito dei
                    rispettivi percorsi individuali. I risultati non sono garantiti in misura
                    identica per ogni soggetto, poiché dipendono da variabili individuali quali
                    genetica, condizione di partenza, aderenza al protocollo, recupero e stile di
                    vita.
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-white">
                    5. Proprietà Intellettuale e Divieto di Diffusione
                  </h4>
                  <p className="mt-1">
                    Il marchio <strong className="text-white">PRIME</strong>, i testi, le immagini,
                    la grafica e tutti i protocolli di allenamento sono protetti dalle leggi sul
                    diritto d’autore. Ogni programma consegnato è strettamente personale e ad uso
                    esclusivo del destinatario: ne è vietata la copia, la condivisione, la
                    pubblicazione o la cessione a terzi senza autorizzazione scritta.
                  </p>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end border-t border-white/10 bg-[#08080A]/80 px-6 py-4">
          <button
            type="button"
            onClick={() => setActiveTab(null)}
            className="rounded-xl bg-[#FF5500] px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-[#ff6a1f]"
          >
            Ho capito, chiudi
          </button>
        </div>
      </div>
    </div>
  );
}

export default function PrimeMarcoRizzo() {
  const [entered, setEntered] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [legalTab, setLegalTab] = useState(null);
  const [privacyAccepted, setPrivacyAccepted] = useState(false);

  const [bookingForm, setBookingForm] = useState({
    mode: 'Video Call',
    service: 'PRIME COACHING',
    goal: 'Ipertrofia & Ricomposizione',
    timeSlot: 'Pomeriggio (14:00 - 18:00)',
    name: '',
    notes: '',
  });

  const handleSelectService = (serviceName) => {
    setBookingForm((prev) => ({ ...prev, service: serviceName }));
    const el = document.getElementById('prenota');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    if (!privacyAccepted) return;
    const text = [
      'Ciao Marco! Vorrei prenotare una consulenza per il percorso PRIME.',
      `• Nome: ${bookingForm.name || 'Non specificato'}`,
      `• Modalità: ${bookingForm.mode}`,
      `• Percorso / Programma: ${bookingForm.service}`,
      `• Obiettivo: ${bookingForm.goal}`,
      `• Fascia oraria preferita: ${bookingForm.timeSlot}`,
      bookingForm.notes ? `• Note: ${bookingForm.notes}` : null,
      '• Consenso Privacy & Disclaimer Medico-Sportivo: Confermato',
    ]
      .filter(Boolean)
      .join('\n');

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const navItems = [
    { label: 'Il Percorso PRIME', href: '#percorsi' },
    { label: 'PRIME Training Series', href: '#training-series' },
    { label: 'Chi sono io?', href: '#chi-sono' },
    { label: 'Prima e Dopo', href: '#prima-e-dopo' },
    { label: 'Prenota', href: '#prenota' },
    { label: 'Le FAQ', href: '#faq' },
  ];

  if (!entered) {
    return (
      <div className="relative min-h-screen w-full overflow-hidden bg-[#08080A] text-white flex flex-col justify-between">
        {/* Background Photo */}
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="./hero-marco.jpg"
            fallback="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1600&q=85"
            alt="Marco Rizzo Personal Trainer"
            className="h-full w-full object-cover object-[center_18%] contrast-110 saturate-90"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#08080A]/80 via-[#08080A]/65 to-[#08080A]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(8,8,10,0.35)_0%,rgba(8,8,10,0.92)_100%)]" />
        </div>

        {/* Top Bar */}
        <header className="relative z-10 flex items-center justify-between px-6 sm:px-12 pt-8">
          <span className="font-syne font-extrabold text-2xl sm:text-3xl tracking-[0.22em] text-[#FF5500]">
            PRIME
          </span>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-4 py-2 text-xs font-medium tracking-wider text-zinc-300 backdrop-blur-md transition hover:border-[#FF5500]/60 hover:text-white"
          >
            <Instagram className="h-3.5 w-3.5 text-[#FF5500]" />
            {INSTAGRAM_HANDLE}
          </a>
        </header>

        {/* Center Hero */}
        <main className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 text-center my-auto py-16">
          <p className="mb-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.35em] text-[#FF5500]">
            MARCO RIZZO • PERSONAL TRAINER & COACH ONLINE
          </p>
          <h1 className="font-oswald text-5xl sm:text-7xl md:text-8xl font-bold uppercase tracking-tight leading-[0.95] text-white">
            COSTRUISCI IL TUO <span className="text-[#FF5500]">PRIME</span>
          </h1>
          <p className="mt-6 max-w-xl text-base sm:text-xl font-normal text-zinc-200 leading-relaxed">
            Un percorso reale, costruito su misura.
          </p>

          <button
            onClick={() => setEntered(true)}
            className="group mt-10 inline-flex items-center gap-3 rounded-full bg-[#FF5500] px-8 py-4 text-sm sm:text-base font-bold uppercase tracking-[0.18em] text-white shadow-[0_0_40px_rgba(255,85,0,0.4)] transition-all duration-300 hover:bg-[#ff6a1f] hover:scale-[1.02]"
          >
            ENTRA NEL PRIME
            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </main>

        {/* Bottom Accent */}
        <footer className="relative z-10 flex flex-col items-center justify-center gap-2 pb-8 px-6 text-center">
          <span className="text-[11px] uppercase tracking-[0.28em] text-zinc-400">
            Biomeccanica Applicata • Programmazione • Performance
          </span>
          <button
            type="button"
            onClick={() => setLegalTab('privacy')}
            className="text-[11px] text-zinc-400 underline decoration-white/20 underline-offset-4 transition hover:text-[#FF5500]"
          >
            Informativa Privacy, Cookie &amp; Disclaimer
          </button>
        </footer>

        <LegalModal activeTab={legalTab} setActiveTab={setLegalTab} />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-[#08080A] text-white">
      {/* Unico Sfondo Fisso Continuo */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <ImageWithFallback
          src="./sfondo-unico.jpg"
          fallback="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1600&q=80"
          alt="Sfondo PRIME"
          className="h-full w-full object-cover object-center opacity-30 contrast-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#08080A]/85 via-[#08080A]/80 to-[#08080A]/95" />
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#08080A]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 py-4">
          <button
            onClick={() => setEntered(false)}
            className="font-syne font-extrabold text-2xl sm:text-3xl tracking-[0.22em] text-[#FF5500] transition hover:opacity-90"
            title="Torna alla schermata iniziale"
          >
            PRIME
          </button>

          <nav className="hidden lg:flex items-center gap-7">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-300 transition hover:text-[#FF5500]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#prenota"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#FF5500] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.15em] text-white transition hover:bg-[#ff6a1f]"
            >
              Inizia Ora
            </a>
            <button
              onClick={() => setDrawerOpen(true)}
              aria-label="Apri menu"
              className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-[#111114]/90 p-2.5 text-white transition hover:border-[#FF5500]"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Right Navigation Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative z-10 flex w-80 max-w-[85vw] flex-col justify-between border-l border-white/10 bg-[#111114] p-7 shadow-2xl">
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <span className="font-syne font-extrabold text-2xl tracking-[0.22em] text-[#FF5500]">
                  PRIME
                </span>
                <button
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Chiudi menu"
                  className="rounded-lg border border-white/15 p-2 text-zinc-300 hover:border-[#FF5500] hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="mt-8 flex flex-col gap-4">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setDrawerOpen(false)}
                    className="rounded-xl px-3 py-2.5 font-oswald text-xl uppercase tracking-wider text-zinc-200 transition hover:bg-white/5 hover:text-[#FF5500]"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="space-y-3 border-t border-white/10 pt-6">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF5500] px-4 py-3 text-xs font-bold uppercase tracking-widest text-white"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Diretto
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-xs font-semibold uppercase tracking-widest text-zinc-200 hover:border-[#FF5500]"
              >
                <Instagram className="h-4 w-4 text-[#FF5500]" />
                {INSTAGRAM_HANDLE}
              </a>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <main className="relative z-10">
        {/* SECTION 1: IL PERCORSO PRIME */}
        <section id="percorsi" className="mx-auto max-w-7xl px-5 sm:px-8 pt-20 pb-24">
          <div className="max-w-3xl">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.28em] text-[#FF5500]">
              IL PERCORSO PRIME
            </span>
            <h2 className="mt-3 font-oswald font-bold uppercase tracking-tight text-white leading-[1.05]">
              <span className="block text-3xl sm:text-5xl md:text-6xl">
                ALLENAMENTO SU MISURA.
              </span>
              <span className="block whitespace-nowrap text-2xl sm:text-4xl md:text-5xl text-[#FF5500] mt-1">
                ZERO COMPROMESSI.
              </span>
            </h2>
            <p className="mt-6 text-base sm:text-lg text-zinc-300 leading-relaxed">
              Il percorso PRIME non è una raccolta di schede precompilate, ma un programma
              costruito sulla persona, sui suoi obiettivi e sulle sue reali esigenze.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {COACHING_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`relative flex flex-col justify-between rounded-2xl border p-7 backdrop-blur-md transition-all duration-300 ${
                  plan.featured
                    ? 'border-[#FF5500] bg-[#111114]/95 shadow-[0_0_45px_rgba(255,85,0,0.18)]'
                    : 'border-white/10 bg-[#111114]/80 hover:border-white/25'
                }`}
              >
                <div>
                  {plan.featured && (
                    <div className="flex items-center justify-end">
                      <span className="rounded-full bg-[#FF5500]/15 border border-[#FF5500]/40 px-3 py-0.5 text-[10px] font-bold uppercase tracking-widest text-[#FF5500]">
                        Consigliato
                      </span>
                    </div>
                  )}

                  <h3 className="mt-4 font-oswald text-2xl sm:text-3xl font-bold uppercase tracking-wide text-white">
                    {plan.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    {plan.subtitle}
                  </p>
                  <p className="mt-4 text-sm text-zinc-300 leading-relaxed">{plan.description}</p>

                  <ul className="mt-6 space-y-3 border-t border-white/10 pt-5">
                    {plan.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-200">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5500]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => handleSelectService(plan.name)}
                  className={`mt-8 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-xs font-bold uppercase tracking-[0.18em] transition ${
                    plan.featured
                      ? 'bg-[#FF5500] text-white hover:bg-[#ff6a1f]'
                      : 'border border-white/15 bg-white/5 text-white hover:border-[#FF5500] hover:bg-[#FF5500]/10'
                  }`}
                >
                  Richiedi {plan.name}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 2: PRIME TRAINING SERIES */}
        <section
          id="training-series"
          className="border-t border-white/10 bg-[#08080A]/50 py-24 backdrop-blur-sm"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-3xl">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.28em] text-[#FF5500]">
                PRIME TRAINING SERIES
              </span>
              <h2 className="mt-3 font-oswald text-3xl sm:text-5xl font-bold uppercase tracking-tight text-white">
                UN OBIETTIVO PRECISO. UN PROGRAMMA DEFINITO.
              </h2>
              <p className="mt-4 text-base text-zinc-300 leading-relaxed">
                Protocolli tematici pronti all’uso, strutturati con criteri biomeccanici e
                progressioni logiche per chi desidera lavorare su un focus specifico.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              {TRAINING_SERIES.map((series) => (
                <div
                  key={series.id}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#111114]/90 backdrop-blur-md transition hover:border-[#FF5500]/60"
                >
                  <div className="relative h-64 w-full overflow-hidden">
                    <ImageWithFallback
                      src={series.image}
                      fallback={series.fallback}
                      alt={series.title}
                      className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105 opacity-75"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111114] via-[#111114]/50 to-transparent" />
                    <span className="absolute top-4 left-4 rounded-full border border-[#FF5500]/50 bg-black/70 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#FF5500] backdrop-blur-md">
                      {series.tag}
                    </span>
                  </div>

                  <div className="p-7 pt-2">
                    <h3 className="font-oswald text-2xl sm:text-3xl font-bold uppercase tracking-wide text-white">
                      {series.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#FF5500]">
                      {series.focus}
                    </p>
                    <p className="mt-3 text-sm text-zinc-300 leading-relaxed">
                      {series.description}
                    </p>
                    <button
                      onClick={() => handleSelectService(`Training Series: ${series.title}`)}
                      className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-white transition group-hover:text-[#FF5500]"
                    >
                      Richiedi questo programma
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: CHI SONO IO? */}
        <section id="chi-sono" className="mx-auto max-w-7xl px-5 sm:px-8 py-24">
          <div className="grid gap-12 lg:grid-cols-12 items-start">
            <div className="lg:col-span-6">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.28em] text-[#FF5500]">
                CHI SONO IO?
              </span>
              <h2 className="mt-3 font-oswald text-3xl sm:text-5xl font-bold uppercase tracking-tight text-white">
                METODO, SCIENZA E APPLICAZIONE REALE.
              </h2>

              <div className="mt-6 space-y-4 text-base text-zinc-200 leading-relaxed">
                <p>
                  Sono <strong className="text-white">Marco Rizzo</strong>, Personal Trainer e
                  Coach Online.
                </p>
                <p>
                  Il mio percorso nasce dalla formazione universitaria in{' '}
                  <strong className="text-white">Scienze Motorie (Chinesiologia)</strong> e
                  prosegue con gli studi in{' '}
                  <strong className="text-white">Scienze della Nutrizione Umana</strong>.
                </p>
                <p>
                  Negli anni ho approfondito e applicato la biomeccanica all’allenamento,
                  imparando a considerare le caratteristiche e le individualità di ogni soggetto
                  nella costruzione di un programma.
                </p>
                <p>
                  Parallelamente, mi sono dedicato alla formazione e alla divulgazione, anche
                  attraverso corsi che mi hanno visto coinvolto nel ruolo di docente.
                </p>
              </div>

              {/* Assistenza Alimentare Integrata */}
              <div className="mt-8 rounded-2xl border border-[#FF5500]/30 bg-[#111114]/90 p-6 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <Sparkles className="h-5 w-5 text-[#FF5500]" />
                  <h3 className="font-oswald text-lg uppercase tracking-wider text-white">
                    Assistenza Alimentare Integrata
                  </h3>
                </div>
                <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
                  I protocolli PRIME sono dedicati esclusivamente alla programmazione
                  dell’allenamento. Per chi desidera affiancare anche un percorso nutrizionale
                  personalizzato, è disponibile una sinergia diretta con professionisti abilitati.
                </p>
              </div>
            </div>

            {/* Portrait + 4 Credential Cards */}
            <div className="lg:col-span-6 space-y-5">
              <div className="relative h-72 sm:h-80 w-full overflow-hidden rounded-2xl border border-white/10 bg-[#111114]/85 backdrop-blur-md">
                <ImageWithFallback
                  src="./marco-bio.jpg"
                  fallback="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=80"
                  alt="Marco Rizzo Personal Trainer"
                  className="h-full w-full object-cover object-center contrast-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08080A]/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5">
                  <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#FF5500]">
                    MARCO RIZZO
                  </span>
                  <p className="text-xs text-zinc-300">Personal Trainer &amp; Coach Online</p>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-[#111114]/85 p-6 backdrop-blur-md">
                <Award className="h-7 w-7 text-[#FF5500]" />
                <h3 className="mt-4 font-oswald text-xl uppercase tracking-wide text-white">
                  Scienze Motorie & Chinesiologia
                </h3>
                <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
                  Formazione accademica dedicata al movimento umano, alla fisiologia
                  dell’esercizio e alla prevenzione.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#111114]/85 p-6 backdrop-blur-md">
                <ShieldCheck className="h-7 w-7 text-[#FF5500]" />
                <h3 className="mt-4 font-oswald text-xl uppercase tracking-wide text-white">
                  Scienze Biologiche della Nutrizione Umana
                </h3>
                <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
                  Approfondimento scientifico dei processi metabolici, energetici e
                  fisiologici legati alla composizione corporea.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#111114]/85 p-6 backdrop-blur-md">
                <Dumbbell className="h-7 w-7 text-[#FF5500]" />
                <h3 className="mt-4 font-oswald text-xl uppercase tracking-wide text-white">
                  Biomeccanica Applicata
                </h3>
                <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
                  Selezione degli esercizi, profili di resistenza e adattamento sulle leve
                  articolari e sulla struttura del singolo soggetto.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#111114]/85 p-6 backdrop-blur-md">
                <BookOpen className="h-7 w-7 text-[#FF5500]" />
                <h3 className="mt-4 font-oswald text-xl uppercase tracking-wide text-white">
                  Formazione & Docenza
                </h3>
                <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
                  Attività di docenza in corsi tecnici e divulgazione scientifica chiara,
                  pratica e priva di falsi miti.
                </p>
              </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: PRIMA E DOPO (STATICA / COLLAGE) */}
        <section
          id="prima-e-dopo"
          className="border-t border-white/10 bg-[#08080A]/50 py-24 backdrop-blur-sm"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-3xl">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.28em] text-[#FF5500]">
                RISULTATI REALI
              </span>
              <h2 className="mt-3 font-oswald text-3xl sm:text-5xl font-bold uppercase tracking-tight text-white">
                PRIMA E DOPO
              </h2>
              <p className="mt-4 text-base text-zinc-300 leading-relaxed">
                Percorsi reali costruiti con costanza, programmazione individualizzata e
                controllo tecnico nel tempo.
              </p>
            </div>

            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {TRANSFORMATIONS.map((item) => (
                <article
                  key={item.id}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-[#111114]/90 backdrop-blur-md"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-black">
                    <ImageWithFallback
                      src={item.image}
                      fallback={item.fallback}
                      alt={`${item.code} - ${item.goal}`}
                      className="h-full w-full object-cover object-center"
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="rounded-md bg-black/75 border border-white/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur-md">
                        PRIMA
                      </span>
                    </div>
                    <div className="absolute top-3 right-3 flex items-center gap-2">
                      <span className="rounded-md bg-[#FF5500] px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-white shadow-lg">
                        DOPO
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#FF5500]">
                      {item.code}
                    </span>
                    <h3 className="mt-1 font-oswald text-2xl font-bold uppercase text-white">
                      {item.goal}
                    </h3>
                    <p className="mt-2 text-sm text-zinc-300 leading-relaxed">{item.detail}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: PRENOTA */}
        <section id="prenota" className="mx-auto max-w-7xl px-5 sm:px-8 py-24">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.28em] text-[#FF5500]">
                PRENOTA LA TUA CONSULENZA
              </span>
              <h2 className="mt-3 font-oswald text-3xl sm:text-5xl font-bold uppercase tracking-tight text-white">
                INIZIA IL TUO PERCORSO PRIME.
              </h2>
              <p className="mt-4 text-base text-zinc-300 leading-relaxed">
                Compila i dettagli qui accanto per inviare subito la tua richiesta su WhatsApp
                con tutte le informazioni già impostate.
              </p>

              <div className="mt-8 space-y-4">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#111114]/85 p-5 backdrop-blur-md transition hover:border-[#FF5500]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FF5500]/15 text-[#FF5500]">
                    <MessageCircle className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      WhatsApp Diretto
                    </p>
                    <p className="mt-0.5 text-base font-bold text-white">{WHATSAPP_DISPLAY}</p>
                  </div>
                </a>

                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#111114]/85 p-5 backdrop-blur-md transition hover:border-[#FF5500]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FF5500]/15 text-[#FF5500]">
                    <Instagram className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      Instagram Ufficiale
                    </p>
                    <p className="mt-0.5 text-base font-bold text-white">{INSTAGRAM_HANDLE}</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleWhatsAppSubmit}
                className="rounded-2xl border border-white/10 bg-[#111114]/90 p-7 sm:p-9 backdrop-blur-md space-y-6"
              >
                {/* Modalità */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-[0.18em] text-zinc-300 mb-3">
                    Modalità di consulenza
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { label: 'Video Call', icon: Video },
                      { label: 'Presenza', icon: MapPin },
                    ].map(({ label, icon: Icon }) => (
                      <button
                        type="button"
                        key={label}
                        onClick={() => setBookingForm({ ...bookingForm, mode: label })}
                        className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-xs font-bold uppercase tracking-wider transition ${
                          bookingForm.mode === label
                            ? 'border-[#FF5500] bg-[#FF5500]/15 text-white'
                            : 'border-white/10 bg-white/5 text-zinc-400 hover:text-white'
                        }`}
                      >
                        <Icon className="h-4 w-4 text-[#FF5500]" />
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Percorso & Obiettivo */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-[0.18em] text-zinc-300 mb-2">
                      Percorso / Programma
                    </label>
                    <select
                      value={bookingForm.service}
                      onChange={(e) =>
                        setBookingForm({ ...bookingForm, service: e.target.value })
                      }
                      className="w-full rounded-xl border border-white/15 bg-[#08080A] px-4 py-3 text-sm text-white focus:border-[#FF5500] focus:outline-none"
                    >
                      <option value="PRIME START">PRIME START</option>
                      <option value="PRIME PROGRAM">PRIME PROGRAM</option>
                      <option value="PRIME COACHING">PRIME COACHING</option>
                      <option value="PRIME ADVANCED">PRIME ADVANCED</option>
                      <option value="PRIME ELITE">PRIME ELITE</option>
                      <option value="Training Series: HYPERTROPHY 6">
                        Training Series: HYPERTROPHY 6
                      </option>
                      <option value="Training Series: GLUTE DEVELOPMENT">
                        Training Series: GLUTE DEVELOPMENT
                      </option>
                      <option value="Training Series: STRENGTH FOUNDATION">
                        Training Series: STRENGTH FOUNDATION
                      </option>
                      <option value="Training Series: UPPER BODY SPECIALIZATION">
                        Training Series: UPPER BODY SPECIALIZATION
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-[0.18em] text-zinc-300 mb-2">
                      Obiettivo Principale
                    </label>
                    <select
                      value={bookingForm.goal}
                      onChange={(e) => setBookingForm({ ...bookingForm, goal: e.target.value })}
                      className="w-full rounded-xl border border-white/15 bg-[#08080A] px-4 py-3 text-sm text-white focus:border-[#FF5500] focus:outline-none"
                    >
                      <option value="Ipertrofia & Ricomposizione">
                        Ipertrofia & Ricomposizione
                      </option>
                      <option value="Performance & Forza">Performance & Forza</option>
                      <option value="Sviluppo Glutei & Lower Body">
                        Sviluppo Glutei & Lower Body
                      </option>
                      <option value="Dimagrimento & Definizione">
                        Dimagrimento & Definizione
                      </option>
                      <option value="Preparazione & Ottimizzazione Estetica">
                        Preparazione & Ottimizzazione Estetica
                      </option>
                    </select>
                  </div>
                </div>

                {/* Nome & Fascia oraria */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-[0.18em] text-zinc-300 mb-2">
                      Nome e Cognome
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Il tuo nome"
                      value={bookingForm.name}
                      onChange={(e) => setBookingForm({ ...bookingForm, name: e.target.value })}
                      className="w-full rounded-xl border border-white/15 bg-[#08080A] px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-[#FF5500] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-[0.18em] text-zinc-300 mb-2">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-[#FF5500]" />
                        Fascia Oraria Preferita
                      </span>
                    </label>
                    <select
                      value={bookingForm.timeSlot}
                      onChange={(e) =>
                        setBookingForm({ ...bookingForm, timeSlot: e.target.value })
                      }
                      className="w-full rounded-xl border border-white/15 bg-[#08080A] px-4 py-3 text-sm text-white focus:border-[#FF5500] focus:outline-none"
                    >
                      <option value="Mattina (09:00 - 13:00)">Mattina (09:00 - 13:00)</option>
                      <option value="Pomeriggio (14:00 - 18:00)">
                        Pomeriggio (14:00 - 18:00)
                      </option>
                      <option value="Sera (18:00 - 21:00)">Sera (18:00 - 21:00)</option>
                    </select>
                  </div>
                </div>

                {/* Note */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-[0.18em] text-zinc-300 mb-2">
                    Note Aggiuntive (facoltativo)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Raccontami brevemente da dove parti, quante volte ti alleni o eventuali esigenze specifiche..."
                    value={bookingForm.notes}
                    onChange={(e) => setBookingForm({ ...bookingForm, notes: e.target.value })}
                    className="w-full rounded-xl border border-white/15 bg-[#08080A] px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-[#FF5500] focus:outline-none"
                  />
                </div>

                <label className="flex items-start gap-3 cursor-pointer rounded-xl border border-white/10 bg-[#08080A]/70 p-4 text-xs text-zinc-300 leading-relaxed">
                  <input
                    type="checkbox"
                    required
                    checked={privacyAccepted}
                    onChange={(e) => setPrivacyAccepted(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 rounded border-white/20 bg-[#111114] accent-[#FF5500]"
                  />
                  <span>
                    Ho letto e accetto l’{' '}
                    <button
                      type="button"
                      onClick={() => setLegalTab('privacy')}
                      className="font-semibold text-[#FF5500] underline hover:text-[#ff6a1f]"
                    >
                      Informativa Privacy &amp; Cookie
                    </button>{' '}
                    e i{' '}
                    <button
                      type="button"
                      onClick={() => setLegalTab('disclaimer')}
                      className="font-semibold text-[#FF5500] underline hover:text-[#ff6a1f]"
                    >
                      Termini e Disclaimer Medico-Sportivo
                    </button>
                    , dichiarando di essere idoneo all’attività fisica e di richiedere informazioni
                    esclusivamente per finalità di allenamento.
                  </span>
                </label>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#FF5500] px-6 py-4 text-sm font-bold uppercase tracking-[0.18em] text-white shadow-[0_0_30px_rgba(255,85,0,0.35)] transition hover:bg-[#ff6a1f]"
                >
                  <Calendar className="h-4 w-4" />
                  Invia Richiesta su WhatsApp
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* SECTION 6: LE FAQ */}
        <section
          id="faq"
          className="border-t border-white/10 bg-[#08080A]/50 py-24 backdrop-blur-sm"
        >
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <div className="text-center">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.28em] text-[#FF5500]">
                DOMANDE FREQUENTI
              </span>
              <h2 className="mt-3 font-oswald text-3xl sm:text-5xl font-bold uppercase tracking-tight text-white">
                LE FAQ
              </h2>
            </div>

            <div className="mt-12 space-y-4">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="overflow-hidden rounded-2xl border border-white/10 bg-[#111114]/90 backdrop-blur-md"
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <span className="font-oswald text-lg sm:text-xl uppercase tracking-wide text-white">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#FF5500] transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-white/10 px-6 pb-6 pt-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-[#08080A]/95 py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 sm:px-8 sm:flex-row">
          <div>
            <span className="font-syne font-extrabold text-2xl tracking-[0.22em] text-[#FF5500]">
              PRIME
            </span>
            <p className="mt-2 text-xs text-zinc-400">
              Marco Rizzo — Personal Trainer & Coach Online • Palermo / Carini
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-zinc-400">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              WhatsApp: {WHATSAPP_DISPLAY}
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              Instagram: {INSTAGRAM_HANDLE}
            </a>
          </div>
        </div>
        <div className="mx-auto mt-8 flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-white/5 px-5 sm:px-8 pt-6 text-[11px] text-zinc-500 sm:flex-row">
          <p>© {new Date().getFullYear()} PRIME — Marco Rizzo. Tutti i diritti riservati.</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setLegalTab('privacy')}
              className="underline decoration-white/15 underline-offset-4 transition hover:text-[#FF5500]"
            >
              Informativa Privacy (GDPR)
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => setLegalTab('cookie')}
              className="underline decoration-white/15 underline-offset-4 transition hover:text-[#FF5500]"
            >
              Cookie Policy
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => setLegalTab('disclaimer')}
              className="underline decoration-white/15 underline-offset-4 transition hover:text-[#FF5500]"
            >
              Disclaimer Medico-Sportivo &amp; Termini
            </button>
          </div>
        </div>
      </footer>

      <LegalModal activeTab={legalTab} setActiveTab={setLegalTab} />
    </div>
  );
}
import React, { useState } from 'react';
import {
  ArrowRight,
  Menu,
  X,
  Check,
  MessageCircle,
  Instagram,
  ChevronDown,
  ShieldCheck,
  Dumbbell,
  Award,
  BookOpen,
  Sparkles,
  Calendar,
  Clock,
  Video,
  MapPin,
  FileText,
  Scale,
  Cookie,
} from 'lucide-react';

const WHATSAPP_NUMBER = '393920464137';
const WHATSAPP_DISPLAY = '+39 392 046 4137';
const INSTAGRAM_HANDLE = '@_mr04__';
const INSTAGRAM_URL = 'https://instagram.com/_mr04__';

const COACHING_PLANS = [
  {
    id: 'prime-start',
    badge: '01 / INGRESSO',
    name: 'PRIME START',
    subtitle: 'Fondamenta & Avviamento Tecnico',
    description:
      'Il punto di partenza ideale per impostare una struttura di lavoro chiara, sicura e progressiva fin dalla prima settimana.',
    features: [
      'Valutazione iniziale completa su obiettivi, storico e disponibilità',
      'Programma di allenamento personalizzato costruito sulle tue leve',
      'Indicazioni tecniche su esecuzione, tempi e gestione dei carichi',
      'Revisione iniziale per verificare l’adattamento al protocollo',
    ],
    featured: false,
  },
  {
    id: 'prime-program',
    badge: '02 / STRUTTURA',
    name: 'PRIME PROGRAM',
    subtitle: 'Performance & Ipertrofia',
    description:
      'Programmazione continua orientata alla crescita muscolare e al miglioramento prestativo con monitoraggio costante.',
    features: [
      'Macrociclo strutturato su obiettivi di ipertrofia o performance',
      'Check settimanale con valutazione degli esercizi selezionati',
      'Supporto in chat dedicata negli orari lavorativi',
    ],
    featured: false,
  },
  {
    id: 'prime-coaching',
    badge: '03 / PIÙ SCELTO',
    name: 'PRIME COACHING',
    subtitle: 'Affiancamento Completo Su Misura',
    description:
      'Il percorso centrale del metodo PRIME: analisi tecnica approfondita, adattamento continuo e dialogo diretto.',
    features: [
      'Programmazione periodizzata su misura aggiornata in base ai feedback',
      'Analisi video dettagliata delle esecuzioni per ottimizzare lo stimolo',
      'Check settimanale strutturato su parametri fisici, carichi e recupero',
      'Supporto prioritario su WhatsApp per dubbi, varianti e gestione settimanale',
    ],
    featured: true,
  },
  {
    id: 'prime-advanced',
    badge: '04 / AVANZATO',
    name: 'PRIME ADVANCED',
    subtitle: 'Ottimizzazione Biomeccanica & Carichi',
    description:
      'Pensato per soggetti intermedi e avanzati che richiedono un controllo millimetrico di volume, intensità e fatica.',
    features: [
      'Analisi biomeccanica avanzata nella scelta di angoli e profili di resistenza',
      'Gestione granulare di volume, intensità, deload e picchi di performance',
      'Check ravvicinati con revisione tecnica costante su ogni alzata chiave',
      'Strategia integrata per fasi di costruzione, ricomposizione o definizione',
    ],
    featured: false,
  },
  {
    id: 'prime-elite',
    badge: '05 / ESCLUSIVO',
    name: 'PRIME ELITE',
    subtitle: 'Follow-Up 1-to-1 Massima Priorità',
    description:
      'Il massimo livello di personalizzazione e presenza diretta per chi cerca un affiancamento sartoriale senza compromessi.',
    features: [
      'Affiancamento individuale ad altissima frequenza con aggiustamenti in tempo reale',
      'Video-call periodiche di allineamento strategico e analisi tecnica',
      'Analisi illimitata delle esecuzioni e gestione completa della preparazione',
      'Canale diretto prioritario 7 giorni su 7',
    ],
    featured: false,
  },
];

const TRAINING_SERIES = [
  {
    id: 'hypertrophy-6',
    tag: '6 SETTIMANE',
    title: 'HYPERTROPHY 6',
    focus: 'Ipertrofia & Densità Muscolare',
    description:
      'Protocollo ad alta efficienza costruito per massimizzare la tensione meccanica, gestire la fatica sistemica e sbloccare nuovi livelli di crescita.',
    image:
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=80',
    fallback:
      'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'glute-development',
    tag: 'SPECIALIZZAZIONE',
    title: 'GLUTE DEVELOPMENT',
    focus: 'Sviluppo Mirato & Profili di Resistenza',
    description:
      'Programmazione scientifica dedicata all’ipertrofia dei glutei: selezione biomeccanica degli esercizi, progressione dei carichi e lavoro su tutti i piani.',
    image: './IMG_9441.jpg',
    fallback:
      'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'strength-foundation',
    tag: 'FORZA & TECNICA',
    title: 'STRENGTH FOUNDATION',
    focus: 'Progressione Sui Multiarticolari',
    description:
      'Costruzione solida della forza di base attraverso schemi motori puliti, gestione intelligente delle percentuali e incremento progressivo dei massimali.',
    image: './IMG_9442.jpg',
    fallback:
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'upper-body-specialization',
    tag: 'FOCUS UPPER',
    title: 'UPPER BODY SPECIALIZATION',
    focus: 'Dorso, Spalle, Petto & Braccia',
    description:
      'Programma mirato a potenziare proporzioni, ampiezza e spessore della parte superiore con distribuzione ottimale di frequenza e recupero.',
    image:
      'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1000&q=80',
    fallback:
      'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=1000&q=80',
  },
];

const TRANSFORMATIONS = [
  {
    id: 'case-01',
    code: 'CASO 01',
    goal: 'Ipertrofia & Densità',
    detail: 'Incremento dei volumi muscolari, miglioramento delle proporzioni e qualità estetica complessiva.',
    image: './IMG_9446.jpeg',
    fallback:
      'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'case-02',
    code: 'CASO 02',
    goal: 'Ricomposizione Corporea',
    detail: 'Riduzione significativa della massa grassa con mantenimento e incremento del tono muscolare.',
    image: './IMG_9447.jpeg',
    fallback:
      'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'case-03',
    code: 'CASO 03',
    goal: 'Glute Development',
    detail: 'Lavoro mirato su catena posteriore, proiezione dei glutei e rimodellamento degli arti inferiori.',
    image: './IMG_9449.jpeg',
    fallback:
      'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'case-04',
    code: 'CASO 04',
    goal: 'Costruzione Massa Magra',
    detail: 'Progressione strutturata su soggetti ectomorfi con incremento pulito di peso e forza.',
    image: './IMG_9445.jpeg',
    fallback:
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'case-05',
    code: 'CASO 05',
    goal: 'Sviluppo Glutei & Postura',
    detail: 'Ottimizzazione biomeccanica degli esercizi chiave, miglioramento posturale e tono muscolare.',
    image: './IMG_9450.jpeg',
    fallback:
      'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1000&q=80',
  },
];

const FAQS = [
  {
    q: 'Come funziona il Coaching Online nella pratica?',
    a: 'Dopo la consulenza iniziale e l’analisi dei tuoi dati, ricevi la tua programmazione personalizzata con indicazioni chiare su esercizi, serie, ripetizioni, recuperi e progressioni. Ogni settimana effettuiamo il check con aggiornamenti, feedback e analisi dei video delle tue esecuzioni.',
  },
  {
    q: 'Posso iniziare anche se mi alleno da poco o riprendo dopo uno stop?',
    a: 'Assolutamente sì. Il percorso viene calibrato sul tuo livello attuale, sulle tue leve articolari e sulla tua capacità di recupero, partendo dalle basi tecniche per costruire progressioni solide senza bruciare le tappe.',
  },
  {
    q: 'Qual è la differenza tra i Percorsi PRIME e le PRIME Training Series?',
    a: 'I Percorsi PRIME sono programmi 100% personalizzati e cuciti sulla singola persona con affiancamento continuo. Le PRIME Training Series sono invece programmi tematici già strutturati su un obiettivo specifico (forza, ipertrofia, glutei, upper body) per chi cerca un protocollo definito da seguire in autonomia.',
  },
  {
    q: 'È previsto anche un supporto per l’alimentazione?',
    a: 'Il mio lavoro si concentra sulla programmazione dell’allenamento e sulla biomeccanica applicata. Per chi desidera integrare anche un piano nutrizionale strutturato, è attiva una collaborazione diretta con figure professionali abilitate.',
  },
  {
    q: 'Posso svolgere la consulenza sia online che in presenza?',
    a: 'Sì. Nella sezione Prenota puoi scegliere tra Video Call (ideale per il coaching online ovunque ti trovi) oppure consulenza in presenza, indicando fascia oraria e obiettivo.',
  },
];

function ImageWithFallback({ src, fallback, alt, className }) {
  const [imgSrc, setImgSrc] = useState(src);
  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      onError={() => {
        if (imgSrc !== fallback) setImgSrc(fallback);
      }}
    />
  );
}

function LegalModal({ activeTab, setActiveTab }) {
  if (!activeTab) return null;

  const tabs = [
    { id: 'privacy', label: 'Informativa Privacy', icon: ShieldCheck },
    { id: 'cookie', label: 'Cookie Policy', icon: Cookie },
    { id: 'disclaimer', label: 'Disclaimer & Termini', icon: Scale },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Note Legali, Privacy e Disclaimer"
    >
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md"
        onClick={() => setActiveTab(null)}
      />
      <div className="relative z-10 flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#111114] text-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="font-syne font-extrabold text-lg tracking-[0.2em] text-[#FF5500]">
              PRIME
            </span>
            <span className="text-xs uppercase tracking-[0.2em] text-zinc-400">
              • Tutela Legale &amp; Trasparenza
            </span>
          </div>
          <button
            type="button"
            onClick={() => setActiveTab(null)}
            aria-label="Chiudi informativa"
            className="rounded-lg border border-white/15 p-2 text-zinc-300 transition hover:border-[#FF5500] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-white/10 bg-[#08080A]/60 px-6 py-3">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition ${
                activeTab === id
                  ? 'border-[#FF5500] bg-[#FF5500]/15 text-white'
                  : 'border-white/10 bg-white/5 text-zinc-400 hover:text-white'
              }`}
            >
              <Icon className="h-3.5 w-3.5 text-[#FF5500]" />
              {label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="overflow-y-auto px-6 py-6 space-y-5 text-sm text-zinc-300 leading-relaxed">
          {activeTab === 'privacy' && (
            <>
              <div>
                <h3 className="font-oswald text-2xl font-bold uppercase text-white">
                  Informativa sul Trattamento dei Dati Personali
                </h3>
                <p className="mt-1 text-xs text-zinc-400">
                  Ai sensi dell’art. 13 del Regolamento (UE) 2016/679 (GDPR) • Aggiornata al 2026
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="font-bold text-white">1. Titolare del Trattamento</h4>
                  <p className="mt-1">
                    Il Titolare del trattamento è <strong className="text-white">Marco Rizzo</strong>{' '}
                    (Personal Trainer &amp; Coach Online — Palermo / Carini, Italia). Per qualsiasi
                    richiesta relativa alla privacy o all’esercizio dei diritti GDPR è possibile
                    contattare direttamente il Titolare tramite WhatsApp al numero{' '}
                    <strong className="text-white">{WHATSAPP_DISPLAY}</strong> o via messaggio
                    diretto sul profilo Instagram{' '}
                    <strong className="text-white">{INSTAGRAM_HANDLE}</strong>.
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-white">2. Tipologia di Dati Trattati</h4>
                  <ul className="mt-1 list-disc pl-5 space-y-1.5">
                    <li>
                      <strong className="text-white">Dati tecnici di navigazione:</strong> i sistemi
                      informatici e l’infrastruttura di hosting (Vercel Inc.) acquisiscono alcuni
                      dati tecnici necessari alla trasmissione delle pagine web (es. indirizzo IP
                      in log tecnici di sicurezza e richieste per il caricamento dei font
                      tipografici Google Fonts).
                    </li>
                    <li>
                      <strong className="text-white">Dati conferiti volontariamente dall’utente:</strong>{' '}
                      nome, cognome, modalità preferita, percorso/programma selezionato, obiettivo e
                      note inserite nel modulo <em>Prenota</em>.{' '}
                      <strong className="text-white">
                        Questo sito non utilizza database propri né archivia dati su server
                        proprietari:
                      </strong>{' '}
                      la compilazione del modulo genera esclusivamente un messaggio precompilato sul
                      dispositivo dell’utente verso l’applicazione WhatsApp (Meta Platforms Ireland
                      Ltd.).
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold text-white">3. Finalità e Base Giuridica</h4>
                  <p className="mt-1">
                    I dati comunicati volontariamente sono trattati esclusivamente per riscontrare
                    la richiesta di consulenza conoscitiva e gestire l’eventuale attivazione del
                    percorso di allenamento richiesto (art. 6, par. 1, lett. b GDPR), nonché per
                    garantire la sicurezza tecnica della piattaforma (art. 6, par. 1, lett. f GDPR).
                    Eventuali dati relativi allo stato di salute o idoneità fisica non vengono
                    raccolti tramite questo sito, ma gestiti separatamente in sede di anamnesi
                    motoria previo esplicito consenso dell’interessato.
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-white">4. Conservazione e Destinatari</h4>
                  <p className="mt-1">
                    I dati sono conservati esclusivamente per il tempo necessario a evadere la
                    richiesta o per la durata del rapporto di coaching instaurato, e non vengono
                    ceduti, diffusi o comunicati a terzi per finalità commerciali o di marketing.
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-white">5. Diritti dell’Interessato</h4>
                  <p className="mt-1">
                    Ai sensi degli artt. 15–22 del GDPR, l’utente può richiedere in qualsiasi
                    momento l’accesso, la rettifica, la cancellazione dei propri dati o la
                    limitazione del trattamento scrivendo ai recapiti del Titolare, nonché proporre
                    reclamo all’Autorità Garante per la Protezione dei Dati Personali (
                    <em>www.garanteprivacy.it</em>).
                  </p>
                </div>
              </div>
            </>
          )}

          {activeTab === 'cookie' && (
            <>
              <div>
                <h3 className="font-oswald text-2xl font-bold uppercase text-white">
                  Cookie Policy
                </h3>
                <p className="mt-1 text-xs text-zinc-400">
                  In conformità alle Linee Guida del Garante Privacy del 10 giugno 2021
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="font-bold text-white">
                    1. Assenza di Cookie di Profilazione e Tracciamento
                  </h4>
                  <p className="mt-1">
                    Questo sito web <strong className="text-white">non installa né utilizza</strong>{' '}
                    cookie di profilazione, cookie pubblicitari, pixel di tracciamento (es. Meta
                    Pixel) né cookie analitici di tracciamento comportamentale (es. Google
                    Analytics).
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-white">2. Risorse Tecniche Necessarie</h4>
                  <p className="mt-1">
                    La navigazione utilizza esclusivamente risorse tecniche strettamente necessarie
                    all’erogazione del sito tramite l’infrastruttura di hosting (Vercel Inc.) e al
                    caricamento dei caratteri tipografici (Google Fonts). L’eventuale apertura di
                    collegamenti esterni verso WhatsApp o Instagram avviene solo su esplicita azione
                    dell’utente ed è regolata dalle rispettive informative delle piattaforme di
                    destinazione.
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-white">3. Esenzione dal Banner di Consenso</h4>
                  <p className="mt-1">
                    Secondo quanto previsto dal Provvedimento del Garante per la Protezione dei Dati
                    Personali del 10 giugno 2021, i siti che impiegano esclusivamente strumenti
                    tecnici privi di finalità di profilazione o tracciamento non sono tenuti a
                    mostrare il banner di acquisizione del consenso all’ingresso. L’utente può
                    comunque disabilitare o cancellare in ogni momento qualsiasi dato di navigazione
                    dalle impostazioni del proprio browser.
                  </p>
                </div>
              </div>
            </>
          )}

          {activeTab === 'disclaimer' && (
            <>
              <div>
                <h3 className="font-oswald text-2xl font-bold uppercase text-white">
                  Disclaimer Medico-Sportivo &amp; Termini del Servizio
                </h3>
                <p className="mt-1 text-xs text-zinc-400">
                  Condizioni generali di utilizzo e limiti dell’attività professionale
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="font-bold text-white">
                    1. Natura Chinesiologica e Assenza di Prestazioni Sanitarie
                  </h4>
                  <p className="mt-1">
                    I percorsi <strong className="text-white">PRIME</strong> e i protocolli{' '}
                    <strong className="text-white">PRIME Training Series</strong> hanno natura
                    esclusivamente motoria, chinesiologica e di programmazione dell’allenamento
                    sportivo. I contenuti del sito e i programmi forniti{' '}
                    <strong className="text-white">
                      non costituiscono prestazioni mediche, sanitarie, fisioterapiche o
                      riabilitative
                    </strong>
                    , né sostituiscono in alcun modo il parere, la diagnosi o la prescrizione del
                    medico curante o dello specialista.
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-white">
                    2. Idoneità Medico-Sportiva e Responsabilità dell’Utente
                  </h4>
                  <p className="mt-1">
                    Prima di intraprendere qualsiasi programma di esercizio fisico, l’utente è tenuto
                    a sottoporre la propria condizione fisica al giudizio di un medico e a munirsi
                    di regolare certificazione di idoneità alla pratica sportiva (non agonistica o
                    agonistica) in corso di validità. L’utente dichiara di non presentare patologie,
                    infortuni o controindicazioni all’attività fisica e si assume la piena
                    responsabilità della corretta esecuzione degli esercizi svolti in autonomia.
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-white">
                    3. Distinzione Professionale sull’Ambito Nutrizionale
                  </h4>
                  <p className="mt-1">
                    Marco Rizzo si occupa esclusivamente della programmazione dell’allenamento e
                    della biomeccanica applicata;{' '}
                    <strong className="text-white">
                      non elabora diete, prescrizioni alimentari né piani nutrizionali clinici
                    </strong>
                    . L’eventuale <em>Assistenza Alimentare Integrata</em> indicata nei percorsi è
                    svolta esclusivamente da professionisti sanitari autonomi regolarmente iscritti
                    al relativo Albo professionale (Biologi Nutrizionisti / Medici).
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-white">
                    4. Variabilità dei Risultati (Sezione Prima e Dopo)
                  </h4>
                  <p className="mt-1">
                    Le trasformazioni e i casi mostrati nella sezione <em>Prima e Dopo</em>{' '}
                    documentano risultati reali raggiunti da singoli clienti nell’ambito dei
                    rispettivi percorsi individuali. I risultati non sono garantiti in misura
                    identica per ogni soggetto, poiché dipendono da variabili individuali quali
                    genetica, condizione di partenza, aderenza al protocollo, recupero e stile di
                    vita.
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-white">
                    5. Proprietà Intellettuale e Divieto di Diffusione
                  </h4>
                  <p className="mt-1">
                    Il marchio <strong className="text-white">PRIME</strong>, i testi, le immagini,
                    la grafica e tutti i protocolli di allenamento sono protetti dalle leggi sul
                    diritto d’autore. Ogni programma consegnato è strettamente personale e ad uso
                    esclusivo del destinatario: ne è vietata la copia, la condivisione, la
                    pubblicazione o la cessione a terzi senza autorizzazione scritta.
                  </p>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end border-t border-white/10 bg-[#08080A]/80 px-6 py-4">
          <button
            type="button"
            onClick={() => setActiveTab(null)}
            className="rounded-xl bg-[#FF5500] px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-[#ff6a1f]"
          >
            Ho capito, chiudi
          </button>
        </div>
      </div>
    </div>
  );
}

export default function PrimeMarcoRizzo() {
  const [entered, setEntered] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [legalTab, setLegalTab] = useState(null);
  const [privacyAccepted, setPrivacyAccepted] = useState(false);

  const [bookingForm, setBookingForm] = useState({
    mode: 'Video Call',
    service: 'PRIME COACHING',
    goal: 'Ipertrofia & Ricomposizione',
    timeSlot: 'Pomeriggio (14:00 - 18:00)',
    name: '',
    notes: '',
  });

  const handleSelectService = (serviceName) => {
    setBookingForm((prev) => ({ ...prev, service: serviceName }));
    const el = document.getElementById('prenota');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    if (!privacyAccepted) return;
    const text = [
      'Ciao Marco! Vorrei prenotare una consulenza per il percorso PRIME.',
      `• Nome: ${bookingForm.name || 'Non specificato'}`,
      `• Modalità: ${bookingForm.mode}`,
      `• Percorso / Programma: ${bookingForm.service}`,
      `• Obiettivo: ${bookingForm.goal}`,
      `• Fascia oraria preferita: ${bookingForm.timeSlot}`,
      bookingForm.notes ? `• Note: ${bookingForm.notes}` : null,
      '• Consenso Privacy & Disclaimer Medico-Sportivo: Confermato',
    ]
      .filter(Boolean)
      .join('\n');

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const navItems = [
    { label: 'Il Percorso PRIME', href: '#percorsi' },
    { label: 'PRIME Training Series', href: '#training-series' },
    { label: 'Chi sono io?', href: '#chi-sono' },
    { label: 'Prima e Dopo', href: '#prima-e-dopo' },
    { label: 'Prenota', href: '#prenota' },
    { label: 'Le FAQ', href: '#faq' },
  ];

  if (!entered) {
    return (
      <div className="relative min-h-screen w-full overflow-hidden bg-[#08080A] text-white flex flex-col justify-between">
        {/* Background Photo */}
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="./hero-marco.jpg"
            fallback="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1600&q=85"
            alt="Marco Rizzo Personal Trainer"
            className="h-full w-full object-cover object-[center_18%] contrast-110 saturate-90"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#08080A]/80 via-[#08080A]/65 to-[#08080A]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(8,8,10,0.35)_0%,rgba(8,8,10,0.92)_100%)]" />
        </div>

        {/* Top Bar */}
        <header className="relative z-10 flex items-center justify-between px-6 sm:px-12 pt-8">
          <span className="font-syne font-extrabold text-2xl sm:text-3xl tracking-[0.22em] text-[#FF5500]">
            PRIME
          </span>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-4 py-2 text-xs font-medium tracking-wider text-zinc-300 backdrop-blur-md transition hover:border-[#FF5500]/60 hover:text-white"
          >
            <Instagram className="h-3.5 w-3.5 text-[#FF5500]" />
            {INSTAGRAM_HANDLE}
          </a>
        </header>

        {/* Center Hero */}
        <main className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 text-center my-auto py-16">
          <p className="mb-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.35em] text-[#FF5500]">
            MARCO RIZZO • PERSONAL TRAINER & COACH ONLINE
          </p>
          <h1 className="font-oswald text-5xl sm:text-7xl md:text-8xl font-bold uppercase tracking-tight leading-[0.95] text-white">
            COSTRUISCI IL TUO <span className="text-[#FF5500]">PRIME</span>
          </h1>
          <p className="mt-6 max-w-xl text-base sm:text-xl font-normal text-zinc-200 leading-relaxed">
            Un percorso reale, costruito su misura.
          </p>

          <button
            onClick={() => setEntered(true)}
            className="group mt-10 inline-flex items-center gap-3 rounded-full bg-[#FF5500] px-8 py-4 text-sm sm:text-base font-bold uppercase tracking-[0.18em] text-white shadow-[0_0_40px_rgba(255,85,0,0.4)] transition-all duration-300 hover:bg-[#ff6a1f] hover:scale-[1.02]"
          >
            ENTRA NEL PRIME
            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </main>

        {/* Bottom Accent */}
        <footer className="relative z-10 flex flex-col items-center justify-center gap-2 pb-8 px-6 text-center">
          <span className="text-[11px] uppercase tracking-[0.28em] text-zinc-400">
            Biomeccanica Applicata • Programmazione • Performance
          </span>
          <button
            type="button"
            onClick={() => setLegalTab('privacy')}
            className="text-[11px] text-zinc-400 underline decoration-white/20 underline-offset-4 transition hover:text-[#FF5500]"
          >
            Informativa Privacy, Cookie &amp; Disclaimer
          </button>
        </footer>

        <LegalModal activeTab={legalTab} setActiveTab={setLegalTab} />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-[#08080A] text-white">
      {/* Unico Sfondo Fisso Continuo */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <ImageWithFallback
          src="./sfondo-unico.jpg"
          fallback="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1600&q=80"
          alt="Sfondo PRIME"
          className="h-full w-full object-cover object-center opacity-30 contrast-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#08080A]/85 via-[#08080A]/80 to-[#08080A]/95" />
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#08080A]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 py-4">
          <button
            onClick={() => setEntered(false)}
            className="font-syne font-extrabold text-2xl sm:text-3xl tracking-[0.22em] text-[#FF5500] transition hover:opacity-90"
            title="Torna alla schermata iniziale"
          >
            PRIME
          </button>

          <nav className="hidden lg:flex items-center gap-7">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-300 transition hover:text-[#FF5500]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#prenota"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#FF5500] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.15em] text-white transition hover:bg-[#ff6a1f]"
            >
              Inizia Ora
            </a>
            <button
              onClick={() => setDrawerOpen(true)}
              aria-label="Apri menu"
              className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-[#111114]/90 p-2.5 text-white transition hover:border-[#FF5500]"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Right Navigation Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative z-10 flex w-80 max-w-[85vw] flex-col justify-between border-l border-white/10 bg-[#111114] p-7 shadow-2xl">
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <span className="font-syne font-extrabold text-2xl tracking-[0.22em] text-[#FF5500]">
                  PRIME
                </span>
                <button
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Chiudi menu"
                  className="rounded-lg border border-white/15 p-2 text-zinc-300 hover:border-[#FF5500] hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="mt-8 flex flex-col gap-4">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setDrawerOpen(false)}
                    className="rounded-xl px-3 py-2.5 font-oswald text-xl uppercase tracking-wider text-zinc-200 transition hover:bg-white/5 hover:text-[#FF5500]"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="space-y-3 border-t border-white/10 pt-6">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF5500] px-4 py-3 text-xs font-bold uppercase tracking-widest text-white"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Diretto
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-xs font-semibold uppercase tracking-widest text-zinc-200 hover:border-[#FF5500]"
              >
                <Instagram className="h-4 w-4 text-[#FF5500]" />
                {INSTAGRAM_HANDLE}
              </a>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <main className="relative z-10">
        {/* SECTION 1: IL PERCORSO PRIME */}
        <section id="percorsi" className="mx-auto max-w-7xl px-5 sm:px-8 pt-20 pb-24">
          <div className="max-w-3xl">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.28em] text-[#FF5500]">
              IL PERCORSO PRIME
            </span>
            <h2 className="mt-3 font-oswald font-bold uppercase tracking-tight text-white leading-[1.05]">
              <span className="block text-3xl sm:text-5xl md:text-6xl">
                ALLENAMENTO SU MISURA.
              </span>
              <span className="block whitespace-nowrap text-2xl sm:text-4xl md:text-5xl text-[#FF5500] mt-1">
                ZERO COMPROMESSI.
              </span>
            </h2>
            <p className="mt-6 text-base sm:text-lg text-zinc-300 leading-relaxed">
              Il percorso PRIME non è una raccolta di schede precompilate, ma un programma
              costruito sulla persona, sui suoi obiettivi e sulle sue reali esigenze.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {COACHING_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`relative flex flex-col justify-between rounded-2xl border p-7 backdrop-blur-md transition-all duration-300 ${
                  plan.featured
                    ? 'border-[#FF5500] bg-[#111114]/95 shadow-[0_0_45px_rgba(255,85,0,0.18)]'
                    : 'border-white/10 bg-[#111114]/80 hover:border-white/25'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#FF5500]">
                      {plan.badge}
                    </span>
                    {plan.featured && (
                      <span className="rounded-full bg-[#FF5500]/15 border border-[#FF5500]/40 px-3 py-0.5 text-[10px] font-bold uppercase tracking-widest text-[#FF5500]">
                        Consigliato
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-oswald text-2xl sm:text-3xl font-bold uppercase tracking-wide text-white">
                    {plan.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    {plan.subtitle}
                  </p>
                  <p className="mt-4 text-sm text-zinc-300 leading-relaxed">{plan.description}</p>

                  <ul className="mt-6 space-y-3 border-t border-white/10 pt-5">
                    {plan.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-200">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5500]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => handleSelectService(plan.name)}
                  className={`mt-8 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-xs font-bold uppercase tracking-[0.18em] transition ${
                    plan.featured
                      ? 'bg-[#FF5500] text-white hover:bg-[#ff6a1f]'
                      : 'border border-white/15 bg-white/5 text-white hover:border-[#FF5500] hover:bg-[#FF5500]/10'
                  }`}
                >
                  Richiedi {plan.name}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 2: PRIME TRAINING SERIES */}
        <section
          id="training-series"
          className="border-t border-white/10 bg-[#08080A]/50 py-24 backdrop-blur-sm"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-3xl">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.28em] text-[#FF5500]">
                PRIME TRAINING SERIES
              </span>
              <h2 className="mt-3 font-oswald text-3xl sm:text-5xl font-bold uppercase tracking-tight text-white">
                UN OBIETTIVO PRECISO. UN PROGRAMMA DEFINITO.
              </h2>
              <p className="mt-4 text-base text-zinc-300 leading-relaxed">
                Protocolli tematici pronti all’uso, strutturati con criteri biomeccanici e
                progressioni logiche per chi desidera lavorare su un focus specifico.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              {TRAINING_SERIES.map((series) => (
                <div
                  key={series.id}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#111114]/90 backdrop-blur-md transition hover:border-[#FF5500]/60"
                >
                  <div className="relative h-64 w-full overflow-hidden">
                    <ImageWithFallback
                      src={series.image}
                      fallback={series.fallback}
                      alt={series.title}
                      className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105 opacity-75"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111114] via-[#111114]/50 to-transparent" />
                    <span className="absolute top-4 left-4 rounded-full border border-[#FF5500]/50 bg-black/70 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#FF5500] backdrop-blur-md">
                      {series.tag}
                    </span>
                  </div>

                  <div className="p-7 pt-2">
                    <h3 className="font-oswald text-2xl sm:text-3xl font-bold uppercase tracking-wide text-white">
                      {series.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#FF5500]">
                      {series.focus}
                    </p>
                    <p className="mt-3 text-sm text-zinc-300 leading-relaxed">
                      {series.description}
                    </p>
                    <button
                      onClick={() => handleSelectService(`Training Series: ${series.title}`)}
                      className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-white transition group-hover:text-[#FF5500]"
                    >
                      Richiedi questo programma
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: CHI SONO IO? */}
        <section id="chi-sono" className="mx-auto max-w-7xl px-5 sm:px-8 py-24">
          <div className="grid gap-12 lg:grid-cols-12 items-start">
            <div className="lg:col-span-6">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.28em] text-[#FF5500]">
                CHI SONO IO?
              </span>
              <h2 className="mt-3 font-oswald text-3xl sm:text-5xl font-bold uppercase tracking-tight text-white">
                METODO, SCIENZA E APPLICAZIONE REALE.
              </h2>

              <div className="mt-6 space-y-4 text-base text-zinc-200 leading-relaxed">
                <p>
                  Sono <strong className="text-white">Marco Rizzo</strong>, Personal Trainer e
                  Coach Online.
                </p>
                <p>
                  Il mio percorso nasce dalla formazione universitaria in{' '}
                  <strong className="text-white">Scienze Motorie (Chinesiologia)</strong> e
                  prosegue con gli studi in{' '}
                  <strong className="text-white">Scienze della Nutrizione Umana</strong>.
                </p>
                <p>
                  Negli anni ho approfondito e applicato la biomeccanica all’allenamento,
                  imparando a considerare le caratteristiche e le individualità di ogni soggetto
                  nella costruzione di un programma.
                </p>
                <p>
                  Parallelamente, mi sono dedicato alla formazione e alla divulgazione, anche
                  attraverso corsi che mi hanno visto coinvolto nel ruolo di docente.
                </p>
              </div>

              {/* Assistenza Alimentare Integrata */}
              <div className="mt-8 rounded-2xl border border-[#FF5500]/30 bg-[#111114]/90 p-6 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <Sparkles className="h-5 w-5 text-[#FF5500]" />
                  <h3 className="font-oswald text-lg uppercase tracking-wider text-white">
                    Assistenza Alimentare Integrata
                  </h3>
                </div>
                <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
                  I protocolli PRIME sono dedicati esclusivamente alla programmazione
                  dell’allenamento. Per chi desidera affiancare anche un percorso nutrizionale
                  personalizzato, è disponibile una sinergia diretta con professionisti abilitati.
                </p>
              </div>
            </div>

            {/* Portrait + 4 Credential Cards */}
            <div className="lg:col-span-6 space-y-5">
              <div className="relative h-72 sm:h-80 w-full overflow-hidden rounded-2xl border border-white/10 bg-[#111114]/85 backdrop-blur-md">
                <ImageWithFallback
                  src="./marco-bio.jpg"
                  fallback="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=80"
                  alt="Marco Rizzo Personal Trainer"
                  className="h-full w-full object-cover object-center contrast-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08080A]/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5">
                  <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#FF5500]">
                    MARCO RIZZO
                  </span>
                  <p className="text-xs text-zinc-300">Personal Trainer &amp; Coach Online</p>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-[#111114]/85 p-6 backdrop-blur-md">
                <Award className="h-7 w-7 text-[#FF5500]" />
                <h3 className="mt-4 font-oswald text-xl uppercase tracking-wide text-white">
                  Scienze Motorie & Chinesiologia
                </h3>
                <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
                  Formazione accademica dedicata al movimento umano, alla fisiologia
                  dell’esercizio e alla prevenzione.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#111114]/85 p-6 backdrop-blur-md">
                <ShieldCheck className="h-7 w-7 text-[#FF5500]" />
                <h3 className="mt-4 font-oswald text-xl uppercase tracking-wide text-white">
                  Scienze Biologiche della Nutrizione Umana
                </h3>
                <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
                  Approfondimento scientifico dei processi metabolici, energetici e
                  fisiologici legati alla composizione corporea.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#111114]/85 p-6 backdrop-blur-md">
                <Dumbbell className="h-7 w-7 text-[#FF5500]" />
                <h3 className="mt-4 font-oswald text-xl uppercase tracking-wide text-white">
                  Biomeccanica Applicata
                </h3>
                <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
                  Selezione degli esercizi, profili di resistenza e adattamento sulle leve
                  articolari e sulla struttura del singolo soggetto.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#111114]/85 p-6 backdrop-blur-md">
                <BookOpen className="h-7 w-7 text-[#FF5500]" />
                <h3 className="mt-4 font-oswald text-xl uppercase tracking-wide text-white">
                  Formazione & Docenza
                </h3>
                <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
                  Attività di docenza in corsi tecnici e divulgazione scientifica chiara,
                  pratica e priva di falsi miti.
                </p>
              </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: PRIMA E DOPO (STATICA / COLLAGE) */}
        <section
          id="prima-e-dopo"
          className="border-t border-white/10 bg-[#08080A]/50 py-24 backdrop-blur-sm"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-3xl">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.28em] text-[#FF5500]">
                RISULTATI REALI
              </span>
              <h2 className="mt-3 font-oswald text-3xl sm:text-5xl font-bold uppercase tracking-tight text-white">
                PRIMA E DOPO
              </h2>
              <p className="mt-4 text-base text-zinc-300 leading-relaxed">
                Percorsi reali costruiti con costanza, programmazione individualizzata e
                controllo tecnico nel tempo.
              </p>
            </div>

            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {TRANSFORMATIONS.map((item) => (
                <article
                  key={item.id}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-[#111114]/90 backdrop-blur-md"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-black">
                    <ImageWithFallback
                      src={item.image}
                      fallback={item.fallback}
                      alt={`${item.code} - ${item.goal}`}
                      className="h-full w-full object-cover object-center"
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="rounded-md bg-black/75 border border-white/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur-md">
                        PRIMA
                      </span>
                    </div>
                    <div className="absolute top-3 right-3 flex items-center gap-2">
                      <span className="rounded-md bg-[#FF5500] px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-white shadow-lg">
                        DOPO
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#FF5500]">
                      {item.code}
                    </span>
                    <h3 className="mt-1 font-oswald text-2xl font-bold uppercase text-white">
                      {item.goal}
                    </h3>
                    <p className="mt-2 text-sm text-zinc-300 leading-relaxed">{item.detail}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: PRENOTA */}
        <section id="prenota" className="mx-auto max-w-7xl px-5 sm:px-8 py-24">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.28em] text-[#FF5500]">
                PRENOTA LA TUA CONSULENZA
              </span>
              <h2 className="mt-3 font-oswald text-3xl sm:text-5xl font-bold uppercase tracking-tight text-white">
                INIZIA IL TUO PERCORSO PRIME.
              </h2>
              <p className="mt-4 text-base text-zinc-300 leading-relaxed">
                Compila i dettagli qui accanto per inviare subito la tua richiesta su WhatsApp
                con tutte le informazioni già impostate.
              </p>

              <div className="mt-8 space-y-4">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#111114]/85 p-5 backdrop-blur-md transition hover:border-[#FF5500]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FF5500]/15 text-[#FF5500]">
                    <MessageCircle className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      WhatsApp Diretto
                    </p>
                    <p className="mt-0.5 text-base font-bold text-white">{WHATSAPP_DISPLAY}</p>
                  </div>
                </a>

                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#111114]/85 p-5 backdrop-blur-md transition hover:border-[#FF5500]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FF5500]/15 text-[#FF5500]">
                    <Instagram className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      Instagram Ufficiale
                    </p>
                    <p className="mt-0.5 text-base font-bold text-white">{INSTAGRAM_HANDLE}</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleWhatsAppSubmit}
                className="rounded-2xl border border-white/10 bg-[#111114]/90 p-7 sm:p-9 backdrop-blur-md space-y-6"
              >
                {/* Modalità */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-[0.18em] text-zinc-300 mb-3">
                    Modalità di consulenza
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { label: 'Video Call', icon: Video },
                      { label: 'Presenza', icon: MapPin },
                    ].map(({ label, icon: Icon }) => (
                      <button
                        type="button"
                        key={label}
                        onClick={() => setBookingForm({ ...bookingForm, mode: label })}
                        className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-xs font-bold uppercase tracking-wider transition ${
                          bookingForm.mode === label
                            ? 'border-[#FF5500] bg-[#FF5500]/15 text-white'
                            : 'border-white/10 bg-white/5 text-zinc-400 hover:text-white'
                        }`}
                      >
                        <Icon className="h-4 w-4 text-[#FF5500]" />
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Percorso & Obiettivo */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-[0.18em] text-zinc-300 mb-2">
                      Percorso / Programma
                    </label>
                    <select
                      value={bookingForm.service}
                      onChange={(e) =>
                        setBookingForm({ ...bookingForm, service: e.target.value })
                      }
                      className="w-full rounded-xl border border-white/15 bg-[#08080A] px-4 py-3 text-sm text-white focus:border-[#FF5500] focus:outline-none"
                    >
                      <option value="PRIME START">PRIME START</option>
                      <option value="PRIME PROGRAM">PRIME PROGRAM</option>
                      <option value="PRIME COACHING">PRIME COACHING</option>
                      <option value="PRIME ADVANCED">PRIME ADVANCED</option>
                      <option value="PRIME ELITE">PRIME ELITE</option>
                      <option value="Training Series: HYPERTROPHY 6">
                        Training Series: HYPERTROPHY 6
                      </option>
                      <option value="Training Series: GLUTE DEVELOPMENT">
                        Training Series: GLUTE DEVELOPMENT
                      </option>
                      <option value="Training Series: STRENGTH FOUNDATION">
                        Training Series: STRENGTH FOUNDATION
                      </option>
                      <option value="Training Series: UPPER BODY SPECIALIZATION">
                        Training Series: UPPER BODY SPECIALIZATION
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-[0.18em] text-zinc-300 mb-2">
                      Obiettivo Principale
                    </label>
                    <select
                      value={bookingForm.goal}
                      onChange={(e) => setBookingForm({ ...bookingForm, goal: e.target.value })}
                      className="w-full rounded-xl border border-white/15 bg-[#08080A] px-4 py-3 text-sm text-white focus:border-[#FF5500] focus:outline-none"
                    >
                      <option value="Ipertrofia & Ricomposizione">
                        Ipertrofia & Ricomposizione
                      </option>
                      <option value="Performance & Forza">Performance & Forza</option>
                      <option value="Sviluppo Glutei & Lower Body">
                        Sviluppo Glutei & Lower Body
                      </option>
                      <option value="Dimagrimento & Definizione">
                        Dimagrimento & Definizione
                      </option>
                      <option value="Preparazione & Ottimizzazione Estetica">
                        Preparazione & Ottimizzazione Estetica
                      </option>
                    </select>
                  </div>
                </div>

                {/* Nome & Fascia oraria */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-[0.18em] text-zinc-300 mb-2">
                      Nome e Cognome
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Il tuo nome"
                      value={bookingForm.name}
                      onChange={(e) => setBookingForm({ ...bookingForm, name: e.target.value })}
                      className="w-full rounded-xl border border-white/15 bg-[#08080A] px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-[#FF5500] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-[0.18em] text-zinc-300 mb-2">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-[#FF5500]" />
                        Fascia Oraria Preferita
                      </span>
                    </label>
                    <select
                      value={bookingForm.timeSlot}
                      onChange={(e) =>
                        setBookingForm({ ...bookingForm, timeSlot: e.target.value })
                      }
                      className="w-full rounded-xl border border-white/15 bg-[#08080A] px-4 py-3 text-sm text-white focus:border-[#FF5500] focus:outline-none"
                    >
                      <option value="Mattina (09:00 - 13:00)">Mattina (09:00 - 13:00)</option>
                      <option value="Pomeriggio (14:00 - 18:00)">
                        Pomeriggio (14:00 - 18:00)
                      </option>
                      <option value="Sera (18:00 - 21:00)">Sera (18:00 - 21:00)</option>
                    </select>
                  </div>
                </div>

                {/* Note */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-[0.18em] text-zinc-300 mb-2">
                    Note Aggiuntive (facoltativo)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Raccontami brevemente da dove parti, quante volte ti alleni o eventuali esigenze specifiche..."
                    value={bookingForm.notes}
                    onChange={(e) => setBookingForm({ ...bookingForm, notes: e.target.value })}
                    className="w-full rounded-xl border border-white/15 bg-[#08080A] px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-[#FF5500] focus:outline-none"
                  />
                </div>

                <label className="flex items-start gap-3 cursor-pointer rounded-xl border border-white/10 bg-[#08080A]/70 p-4 text-xs text-zinc-300 leading-relaxed">
                  <input
                    type="checkbox"
                    required
                    checked={privacyAccepted}
                    onChange={(e) => setPrivacyAccepted(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 rounded border-white/20 bg-[#111114] accent-[#FF5500]"
                  />
                  <span>
                    Ho letto e accetto l’{' '}
                    <button
                      type="button"
                      onClick={() => setLegalTab('privacy')}
                      className="font-semibold text-[#FF5500] underline hover:text-[#ff6a1f]"
                    >
                      Informativa Privacy &amp; Cookie
                    </button>{' '}
                    e i{' '}
                    <button
                      type="button"
                      onClick={() => setLegalTab('disclaimer')}
                      className="font-semibold text-[#FF5500] underline hover:text-[#ff6a1f]"
                    >
                      Termini e Disclaimer Medico-Sportivo
                    </button>
                    , dichiarando di essere idoneo all’attività fisica e di richiedere informazioni
                    esclusivamente per finalità di allenamento.
                  </span>
                </label>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#FF5500] px-6 py-4 text-sm font-bold uppercase tracking-[0.18em] text-white shadow-[0_0_30px_rgba(255,85,0,0.35)] transition hover:bg-[#ff6a1f]"
                >
                  <Calendar className="h-4 w-4" />
                  Invia Richiesta su WhatsApp
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* SECTION 6: LE FAQ */}
        <section
          id="faq"
          className="border-t border-white/10 bg-[#08080A]/50 py-24 backdrop-blur-sm"
        >
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <div className="text-center">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.28em] text-[#FF5500]">
                DOMANDE FREQUENTI
              </span>
              <h2 className="mt-3 font-oswald text-3xl sm:text-5xl font-bold uppercase tracking-tight text-white">
                LE FAQ
              </h2>
            </div>

            <div className="mt-12 space-y-4">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="overflow-hidden rounded-2xl border border-white/10 bg-[#111114]/90 backdrop-blur-md"
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <span className="font-oswald text-lg sm:text-xl uppercase tracking-wide text-white">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#FF5500] transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-white/10 px-6 pb-6 pt-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-[#08080A]/95 py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 sm:px-8 sm:flex-row">
          <div>
            <span className="font-syne font-extrabold text-2xl tracking-[0.22em] text-[#FF5500]">
              PRIME
            </span>
            <p className="mt-2 text-xs text-zinc-400">
              Marco Rizzo — Personal Trainer & Coach Online • Palermo / Carini
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-zinc-400">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              WhatsApp: {WHATSAPP_DISPLAY}
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              Instagram: {INSTAGRAM_HANDLE}
            </a>
          </div>
        </div>
        <div className="mx-auto mt-8 flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-white/5 px-5 sm:px-8 pt-6 text-[11px] text-zinc-500 sm:flex-row">
          <p>© {new Date().getFullYear()} PRIME — Marco Rizzo. Tutti i diritti riservati.</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setLegalTab('privacy')}
              className="underline decoration-white/15 underline-offset-4 transition hover:text-[#FF5500]"
            >
              Informativa Privacy (GDPR)
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => setLegalTab('cookie')}
              className="underline decoration-white/15 underline-offset-4 transition hover:text-[#FF5500]"
            >
              Cookie Policy
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => setLegalTab('disclaimer')}
              className="underline decoration-white/15 underline-offset-4 transition hover:text-[#FF5500]"
            >
              Disclaimer Medico-Sportivo &amp; Termini
            </button>
          </div>
        </div>
      </footer>

      <LegalModal activeTab={legalTab} setActiveTab={setLegalTab} />
    </div>
  );
}
