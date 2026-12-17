import type { Lang } from "@/locales";

export const LEGAL_SLUGS = ["privacy", "cookies", "accessibility"] as const;
export type LegalSlug = (typeof LEGAL_SLUGS)[number];

export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  table?: {
    caption: string;
    head: string[];
    rows: string[][];
  };
};

export type LegalPageContent = {
  slug: LegalSlug;
  eyebrow: string;
  title: string;
  description: string;
  updated: string;
  intro: string[];
  sections: LegalSection[];
  contact: {
    heading: string;
    text: string;
  };
  otherPagesLabel: string;
};

export const LEGAL_LINKS: Record<
  LegalSlug,
  { it: string; en: string; path: string }
> = {
  privacy: { it: "Privacy", en: "Privacy", path: "/privacy" },
  cookies: { it: "Cookie", en: "Cookies", path: "/cookies" },
  accessibility: {
    it: "Accessibilità",
    en: "Accessibility",
    path: "/accessibility",
  },
};

const content: Record<Lang, Record<LegalSlug, LegalPageContent>> = {
  it: {
    privacy: {
      slug: "privacy",
      eyebrow: "Informazioni legali",
      title: "Informativa privacy",
      description:
        "Informativa sul trattamento dei dati personali ai sensi del Regolamento (UE) 2016/679 (GDPR) per il portfolio di Jason Bini.",
      updated: "17 dicembre 2026",
      intro: [
        "Questa informativa spiega quali dati personali sono trattati visitando questo sito, per quali finalità e con quali diritti. Il sito è un portfolio personale e non svolge attività commerciali di raccolta dati.",
      ],
      sections: [
        {
          heading: "1. Titolare del trattamento",
          paragraphs: [
            "Il titolare del trattamento è Jason Bini, persona fisica, Tolentino (MC), Italia. Per qualsiasi richiesta relativa ai dati personali puoi scrivere a jasonbini@tuta.io.",
          ],
        },
        {
          heading: "2. Quali dati trattiamo",
          paragraphs: [
            "Il sito non richiede registrazione e non invia i dati del modulo di contatto a un server: il modulo apre semplicemente il programma di posta elettronica del visitatore con il messaggio già composto.",
          ],
          list: [
            "Dati di navigazione tecnici: durante la visita il provider di hosting può registrare dati tecnici come indirizzo IP, tipo di browser, data e ora della richiesta e pagina richiesta, per erogare il sito, prevenire abusi e garantire la sicurezza.",
            "Dati forniti volontariamente: se scegli di scrivere via email o telefono, trattiamo nome, indirizzo email, numero di telefono e il contenuto del messaggio per rispondere alla tua richiesta.",
            "Preferenze locali: il sito salva nel tuo browser la preferenza Animazioni ON/OFF e la scelta fatta sull'avviso cookie. Questi dati restano sul tuo dispositivo e non vengono inviati a noi.",
          ],
        },
        {
          heading: "3. Finalità e basi giuridiche",
          list: [
            "Erogazione, sicurezza e funzionamento tecnico del sito: interesse legittimo del titolare (art. 6, par. 1, lett. f GDPR).",
            "Risposta a richieste di contatto o informazioni: esecuzione di misure precontrattuali o interesse legittimo (art. 6, par. 1, lett. b e f GDPR).",
            "Adempimento di eventuali obblighi di legge: base giuridica art. 6, par. 1, lett. c GDPR.",
          ],
          paragraphs: [
            "Non svolgiamo attività di marketing, profilazione né prendiamo decisioni automatizzate basate sui dati personali.",
          ],
        },
        {
          heading: "4. Destinatari e hosting",
          paragraphs: [
            "Il sito è ospitato su Vercel Inc., fornitore di infrastruttura tecnica che tratta i dati di navigazione come responsabile del trattamento. Eventuali trasferimenti di dati verso paesi terzi avvengono, ove applicabile, sulla base di decisioni di adeguatezza o delle Clausole Contrattuali Standard previste dagli articoli 44 e seguenti del GDPR.",
            "I dati non vengono venduti né condivisi con terze parti per finalità commerciali. Potranno essere comunicati solo a fornitori tecnici o ad autorità quando previsto dalla legge.",
          ],
        },
        {
          heading: "5. Per quanto tempo conserviamo i dati",
          list: [
            "Log tecnici del provider di hosting: per il tempo minimo necessario alla sicurezza e al funzionamento, secondo le policy del fornitore.",
            "Email e richieste di contatto: per il tempo necessario a gestire la richiesta e, se previsto, per gli obblighi di legge.",
            "Preferenze salvate nel browser: fino a quando non le cancelli dalle impostazioni del browser o dal sito.",
          ],
        },
        {
          heading: "6. I tuoi diritti",
          paragraphs: [
            "In qualità di interessato puoi esercitare i diritti previsti dagli articoli 15–22 del GDPR: accesso, rettifica, cancellazione, limitazione del trattamento, opposizione, portabilità, revoca del consenso quando presente (senza pregiudicare la liceità del trattamento precedente).",
          ],
          list: [
            "Puoi scrivere a jasonbini@tuta.io per esercitare i tuoi diritti.",
            "Hai inoltre diritto di proporre reclamo al Garante per la protezione dei dati personali (www.garanteprivacy.it).",
          ],
        },
        {
          heading: "7. Minori e modifiche",
          paragraphs: [
            "Il sito non è rivolto a bambini e non raccogliamo consapevolmente dati di minori di 14 anni. Se ritieni che siano stati inviati dati di un minore, contattaci per rimuoverli.",
            "Questa informativa può essere aggiornata per riflettere modifiche tecniche o normative; la data di ultimo aggiornamento è indicata in cima alla pagina.",
          ],
        },
      ],
      contact: {
        heading: "Domande sulla privacy?",
        text: "Scrivi a jasonbini@tuta.io: risponderemo il prima possibile.",
      },
      otherPagesLabel: "Altre informazioni legali",
    },
    cookies: {
      slug: "cookies",
      eyebrow: "Informazioni legali",
      title: "Informativa cookie",
      description:
        "Cookie policy del portfolio di Jason Bini: nessun cookie di profilazione, solo memoria tecnica locale per le preferenze.",
      updated: "17 dicembre 2026",
      intro: [
        "Questa cookie policy descrive l'uso di cookie e di altri identificatori salvati nel browser durante la navigazione, ai sensi dell'art. 5, par. 3 della direttiva ePrivacy (2002/58/CE) e delle linee guida del Garante privacy italiano.",
      ],
      sections: [
        {
          heading: "1. Nessun cookie di profilazione o tracciamento",
          paragraphs: [
            "Questo sito non utilizza cookie di profilazione, cookie pubblicitari, strumenti di analytics, pixel di tracciamento, social plugin incorporati o risorse caricate da terze parti. Non raccogliamo statistiche comportamentali né condividiamo dati con inserzionisti.",
            "Per questo motivo non sono presenti cookie o tracker non essenziali che richiedano il consenso preventivo. L'avviso mostrato alla prima visita serve a informarti in modo trasparente e a ricordare la tua scelta; sia Accetta sia Rifiuta lasciano invariato il funzionamento del sito e non attivano alcun tracciamento.",
          ],
        },
        {
          heading: "2. Memoria tecnica locale utilizzata",
          paragraphs: [
            "Il sito usa la memoria locale del browser (localStorage) solo per funzioni tecniche e preferenze dell'utente. Questi dati non vengono trasmessi ai nostri server né condivisi con terze parti.",
          ],
          table: {
            caption: "Elenco delle voci salvate nel browser",
            head: ["Nome", "Tipo", "Finalità", "Durata"],
            rows: [
              [
                "jb-motion-v2",
                "localStorage (prima parte)",
                "Ricorda se le animazioni sono attive o disattivate, scelta dell'utente.",
                "Fino a cancellazione manuale",
              ],
              [
                "jb-cookie-consent-v1",
                "localStorage (prima parte)",
                "Ricorda la scelta effettuata sull'avviso cookie per non ripeterlo a ogni visita.",
                "Fino a cancellazione manuale",
              ],
              [
                "jb-projects-view-v1",
                "localStorage (prima parte)",
                "Ricorda se i progetti sono mostrati in griglia o in lista, scelta dell'utente.",
                "Fino a cancellazione manuale",
              ],
            ],
          },
        },
        {
          heading: "3. Hosting e log tecnici",
          paragraphs: [
            "Il provider di hosting Vercel Inc. può registrare log tecnici di connessione (ad esempio indirizzo IP, user agent, data e ora) per sicurezza, diagnostica e continuità del servizio. Questi log sono trattati come descritto nell'Informativa privacy e non sono usati per profilazione.",
          ],
        },
        {
          heading: "4. Gestire o eliminare le preferenze",
          paragraphs: [
            "Puoi modificare la tua scelta in qualsiasi momento con il pulsante Preferenze cookie nel footer, che riapre l'avviso. Puoi anche cancellare la memoria locale dalle impostazioni del browser (sezione privacy e sicurezza / dati dei siti).",
            "La disattivazione della memoria locale tecnica può impedire al sito di ricordare la preferenza Animazioni ON/OFF o la chiusura dell'avviso.",
          ],
        },
        {
          heading: "5. Riferimenti normativi",
          paragraphs: [
            "Direttiva 2002/58/CE (ePrivacy), Regolamento (UE) 2016/679 (GDPR), Linee guida del Garante per la protezione dei dati personali su cookie e altri identificatori (2021). Per i dati personali si applica anche l'Informativa privacy.",
          ],
        },
      ],
      contact: {
        heading: "Dubbi sui cookie?",
        text: "Scrivi a jasonbini@tuta.io per qualsiasi chiarimento.",
      },
      otherPagesLabel: "Altre informazioni legali",
    },
    accessibility: {
      slug: "accessibility",
      eyebrow: "Informazioni legali",
      title: "Dichiarazione di accessibilità",
      description:
        "Impegno del portfolio di Jason Bini per l'accessibilità digitale secondo WCAG 2.2 livello AA e i principi dello European Accessibility Act.",
      updated: "17 dicembre 2026",
      intro: [
        "Questo sito è un portfolio personale e vuole essere fruibile da tutte le persone, comprese quelle che usano lettori di schermo, navigazione da tastiera, ingrandimento o preferenze di riduzione del movimento.",
      ],
      sections: [
        {
          heading: "1. Standard di riferimento",
          paragraphs: [
            "Il sito è progettato e verificato prendendo come riferimento le Linee guida WCAG 2.2 livello AA del W3C e i requisiti di accessibilità della Direttiva (UE) 2019/882 (European Accessibility Act).",
          ],
        },
        {
          heading: "2. Misure adottate",
          list: [
            "Struttura semantica con landmark, gerarchia dei titoli e link Vai al contenuto.",
            "Navigazione completa da tastiera con indicatore di focus visibile.",
            "Contrasto dei colori elevato su sfondo scuro e testo ridimensionabile.",
            "Pulsante per disattivare le animazioni e rispetto di prefers-reduced-motion: i contenuti restano visibili e leggibili senza movimento.",
            "Contenuti decorativi (canvas 3D, sfondi, cursore personalizzato) nascosti alle tecnologie assistive; immagini informative con testo alternativo.",
            "Moduli con etichette associate, messaggi di stato annunciati e istruzioni chiare.",
            "Menu di navigazione con gestione del focus, chiusura con Esc e attributi ARIA.",
          ],
        },
        {
          heading: "3. Stato di conformità e verifiche",
          paragraphs: [
            "Ultima verifica tecnica: dicembre 2026. Sono stati controllati contrasto, struttura dei contenuti, navigazione da tastiera, focus, moduli, lingua e comportamento con animazioni disattivate.",
          ],
        },
        {
          heading: "4. Limiti noti",
          list: [
            "Il curriculum vitae in PDF scaricabile può non essere completamente accessibile a tutti i lettori di schermo: su richiesta forniamo i contenuti in formato testo o HTML.",
            "I siti esterni collegati (GitHub, LinkedIn, siti dei progetti) non sono controllati da noi e possono avere requisiti di accessibilità diversi.",
            "Alcune animazioni 3D sono decorative e vengono sostituite da immagini statiche quando le animazioni sono disattivate o WebGL non è disponibile.",
          ],
        },
        {
          heading: "5. Segnalazioni",
          paragraphs: [
            "Se incontri una barriera di accessibilità, descrivi la pagina, il dispositivo e il problema scrivendo a jasonbini@tuta.io. Cercheremo di rispondere e risolvere il prima possibile.",
          ],
        },
      ],
      contact: {
        heading: "Hai trovato un problema di accessibilità?",
        text: "Scrivi a jasonbini@tuta.io con i dettagli: interveniamo appena possibile.",
      },
      otherPagesLabel: "Altre informazioni legali",
    },
  },
  en: {
    privacy: {
      slug: "privacy",
      eyebrow: "Legal information",
      title: "Privacy notice",
      description:
        "Privacy notice under Regulation (EU) 2016/679 (GDPR) for Jason Bini's portfolio.",
      updated: "17 December 2026",
      intro: [
        "This notice explains which personal data is processed when you visit this site, for which purposes and how you can exercise your rights. The site is a personal portfolio and does not run commercial data-collection activities.",
      ],
      sections: [
        {
          heading: "1. Data controller",
          paragraphs: [
            "The data controller is Jason Bini, an individual based in Tolentino (MC), Italy. For any request concerning personal data, email jasonbini@tuta.io.",
          ],
        },
        {
          heading: "2. Data we process",
          paragraphs: [
            "The site does not require registration and does not send contact form data to a server: the form simply opens the visitor's email client with a pre-filled message.",
          ],
          list: [
            "Technical browsing data: while you visit, the hosting provider may record technical data such as IP address, browser type, date and time of the request and requested page, to deliver the site, prevent abuse and keep it secure.",
            "Data you provide voluntarily: if you contact us by email or phone, we process your name, email address, phone number and message content to answer your request.",
            "Local preferences: the site stores your Motion ON/OFF preference and your choice on the cookie notice in your browser. This data stays on your device and is not sent to us.",
          ],
        },
        {
          heading: "3. Purposes and legal bases",
          list: [
            "Delivering, securing and technically operating the site: legitimate interest of the controller (Art. 6(1)(f) GDPR).",
            "Answering contact or information requests: pre-contractual steps at your request or legitimate interest (Art. 6(1)(b) and (f) GDPR).",
            "Complying with legal obligations where applicable: Art. 6(1)(c) GDPR.",
          ],
          paragraphs: [
            "We do not carry out marketing, profiling or automated decision-making based on personal data.",
          ],
        },
        {
          heading: "4. Recipients and hosting",
          paragraphs: [
            "The site is hosted by Vercel Inc., a technical infrastructure provider that processes browsing data as a data processor. Any transfers outside the European Economic Area rely, where applicable, on adequacy decisions or the Standard Contractual Clauses under Articles 44 et seq. GDPR.",
            "Data is not sold or shared with third parties for commercial purposes. It may be disclosed only to technical providers or authorities where required by law.",
          ],
        },
        {
          heading: "5. How long we keep data",
          list: [
            "Hosting technical logs: for the minimum time needed for security and operation, according to the provider's policies.",
            "Emails and contact requests: for as long as needed to handle the request and, where applicable, to meet legal obligations.",
            "Browser preferences: until you clear them in your browser settings or through the site.",
          ],
        },
        {
          heading: "6. Your rights",
          paragraphs: [
            "As a data subject you can exercise the rights under Articles 15–22 GDPR: access, rectification, erasure, restriction of processing, objection, portability and withdrawal of consent where applicable (without affecting the lawfulness of prior processing).",
          ],
          list: [
            "Email jasonbini@tuta.io to exercise your rights.",
            "You also have the right to lodge a complaint with the Italian data protection authority (Garante per la protezione dei dati personali, www.garanteprivacy.it).",
          ],
        },
        {
          heading: "7. Minors and changes",
          paragraphs: [
            "The site is not directed at children and we do not knowingly collect data from minors under 14. If you believe a minor's data was sent, contact us to have it removed.",
            "This notice may be updated to reflect technical or legal changes; the last-updated date is shown at the top of the page.",
          ],
        },
      ],
      contact: {
        heading: "Privacy questions?",
        text: "Email jasonbini@tuta.io and we will answer as soon as possible.",
      },
      otherPagesLabel: "Other legal information",
    },
    cookies: {
      slug: "cookies",
      eyebrow: "Legal information",
      title: "Cookie notice",
      description:
        "Jason Bini's portfolio cookie notice: no profiling cookies, only local technical storage for preferences.",
      updated: "17 December 2026",
      intro: [
        "This cookie notice describes the use of cookies and other identifiers stored in your browser while browsing, under Article 5(3) of the ePrivacy Directive (2002/58/EC) and the guidelines of the Italian data protection authority.",
      ],
      sections: [
        {
          heading: "1. No profiling or tracking cookies",
          paragraphs: [
            "This site does not use profiling cookies, advertising cookies, analytics tools, tracking pixels, embedded social plugins or third-party resources. We do not collect behavioural statistics or share data with advertisers.",
            "For this reason there are no non-essential cookies or trackers requiring prior consent. The notice shown on your first visit is there to inform you transparently and remember your choice; both Accept and Reject leave the site unchanged and enable no tracking.",
          ],
        },
        {
          heading: "2. Local technical storage used",
          paragraphs: [
            "The site uses browser local storage (localStorage) only for technical functions and user preferences. This data is not sent to our servers or shared with third parties.",
          ],
          table: {
            caption: "Items stored in the browser",
            head: ["Name", "Type", "Purpose", "Duration"],
            rows: [
              [
                "jb-motion-v2",
                "localStorage (first party)",
                "Remembers whether animations are on or off, as chosen by the user.",
                "Until manually cleared",
              ],
              [
                "jb-cookie-consent-v1",
                "localStorage (first party)",
                "Remembers the choice made on the cookie notice so it is not shown on every visit.",
                "Until manually cleared",
              ],
              [
                "jb-projects-view-v1",
                "localStorage (first party)",
                "Remembers whether projects are shown in grid or list view, as chosen by the user.",
                "Until manually cleared",
              ],
            ],
          },
        },
        {
          heading: "3. Hosting and technical logs",
          paragraphs: [
            "The hosting provider Vercel Inc. may record technical connection logs (such as IP address, user agent, date and time) for security, diagnostics and service continuity. These logs are processed as described in the Privacy notice and are not used for profiling.",
          ],
        },
        {
          heading: "4. Managing or deleting preferences",
          paragraphs: [
            "You can change your choice at any time with the Cookie preferences button in the footer, which reopens the notice. You can also clear local storage in your browser settings (privacy and security / site data).",
            "Disabling technical local storage may prevent the site from remembering the Motion ON/OFF preference or the dismissal of the notice.",
          ],
        },
        {
          heading: "5. Legal references",
          paragraphs: [
            "Directive 2002/58/EC (ePrivacy), Regulation (EU) 2016/679 (GDPR) and the Italian data protection authority guidelines on cookies and other identifiers (2021). The Privacy notice also applies to personal data.",
          ],
        },
      ],
      contact: {
        heading: "Questions about cookies?",
        text: "Email jasonbini@tuta.io for any clarification.",
      },
      otherPagesLabel: "Other legal information",
    },
    accessibility: {
      slug: "accessibility",
      eyebrow: "Legal information",
      title: "Accessibility statement",
      description:
        "Jason Bini's portfolio commitment to digital accessibility under WCAG 2.2 Level AA and the European Accessibility Act.",
      updated: "17 December 2026",
      intro: [
        "This personal portfolio aims to be usable by everyone, including people using screen readers, keyboard navigation, magnification or reduced-motion preferences.",
      ],
      sections: [
        {
          heading: "1. Standards",
          paragraphs: [
            "The site is designed and checked against the W3C WCAG 2.2 Level AA guidelines and the accessibility requirements of Directive (EU) 2019/882 (European Accessibility Act).",
          ],
        },
        {
          heading: "2. Measures in place",
          list: [
            "Semantic structure with landmarks, heading hierarchy and a skip-to-content link.",
            "Full keyboard navigation with visible focus indicators.",
            "High colour contrast on the dark background and resizable text.",
            "A motion toggle and support for prefers-reduced-motion: content stays visible and readable without movement.",
            "Decorative content (3D canvas, backgrounds, custom cursor) is hidden from assistive technology; informative images have alt text.",
            "Form fields have associated labels, announced status messages and clear instructions.",
            "Navigation menu manages focus, closes with Esc and exposes ARIA attributes.",
          ],
        },
        {
          heading: "3. Conformance status and checks",
          paragraphs: [
            "Last technical check: December 2026. Contrast, content structure, keyboard navigation, focus, forms, language and behaviour with animations turned off were verified.",
          ],
        },
        {
          heading: "4. Known limitations",
          list: [
            "The downloadable PDF CV may not be fully accessible to every screen reader: we can provide the content in text or HTML format on request.",
            "External linked sites (GitHub, LinkedIn, project websites) are not controlled by us and may have different accessibility requirements.",
            "Some 3D animations are decorative and are replaced by static images when animations are turned off or WebGL is unavailable.",
          ],
        },
        {
          heading: "5. Feedback",
          paragraphs: [
            "If you encounter an accessibility barrier, describe the page, device and issue by emailing jasonbini@tuta.io. We will try to reply and fix it as soon as possible.",
          ],
        },
      ],
      contact: {
        heading: "Found an accessibility problem?",
        text: "Email jasonbini@tuta.io with the details and we will address it as soon as possible.",
      },
      otherPagesLabel: "Other legal information",
    },
  },
};

export function getLegalContent(lang: Lang, slug: LegalSlug): LegalPageContent {
  return content[lang][slug];
}

export function isLegalSlug(value: string): value is LegalSlug {
  return (LEGAL_SLUGS as readonly string[]).includes(value);
}
