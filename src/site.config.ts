/**
 * Alle klantgegevens op één plek.
 * Per klant: dit bestand invullen + src/styles/tokens.css aanpassen.
 */
export const site = {
  /** Volledige URL zonder slash op het einde (nodig voor sitemap en canonical links) */
  url: 'https://praktijkkerstens.be',
  /** workers.dev-adres van de Worker; de automatische klikronde test hier zolang de site niet live is */
  previewUrl: 'https://praktijk-kerstens.nick-c6f.workers.dev',
  name: 'Logopediepraktijk Kerstens',
  /** Standaard SEO-omschrijving, per pagina te overschrijven */
  description:
    'Logopedie voor kinderen en jongeren met spraak-, taal-, leer- of oro-myofunctionele problemen in de regio Kalmthout, Essen en Wuustwezel.',
  locale: 'nl-BE',
  /** Standaard deelafbeelding (1200×630) in /public */
  ogImage: '/og-image.jpg',

  contact: {
    email: 'info@praktijkkerstens.be',
    phone: '+32 493 17 75 62',
    /** Laat leeg wat niet van toepassing is */
    address: {
      street: 'Guido Gezellelaan 41',
      postalCode: '2910',
      city: 'Essen',
      country: 'BE',
    },
    vat: '', // BE0123.456.789
    /** RIZIV-nummer van de logopediste */
    riziv: '6-0491-68-801',
  },

  /** Hoofdmenu. Volgorde = volgorde in de header. */
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Toepassingen', href: '/#toepassingen' },
    { label: 'Werkwijze', href: '/#werkwijze' },
    { label: 'Over mij', href: '/#over-mij' },
    { label: 'Contact', href: '/#contact' },
  ],

  /** Knop rechts in de header (optioneel, zet op null om te verbergen) */
  headerCta: null as { label: string; href: string } | null,

  socials: {
    facebook: '',
    instagram: '',
    linkedin: '',
  },

  /** Contactformulier */
  form: {
    /** Waar de aanvragen naartoe gaan */
    to: 'ellen@praktijkkerstens.be',
    /**
     * Hoe de mail verstuurd wordt:
     * - 'smtp':  via de eigen mailbox van de klant (bv. MXroute). Wachtwoord = Secret SMTP_PASSWORD.
     * - 'brevo': via Brevo. API-sleutel = Secret BREVO_API_KEY.
     */
    provider: 'smtp' as 'smtp' | 'brevo',
    /**
     * Afzender. Bij smtp: het adres van de mailbox zelf (anders faalt SPF/DKIM).
     * Bij brevo: een geverifieerde afzender in Brevo.
     */
    from: { email: 'ellen@praktijkkerstens.be', name: 'Website Praktijk Kerstens' },
    smtp: {
      /** Bij MXroute: de servernaam uit het MXroute-panel (bv. xxx.mxrouting.net) */
      host: 'everest.mxrouting.net',
      /** 465 = TLS (aanbevolen), 587 = STARTTLS */
      port: 465,
      /** info@ is enkel een doorverwijzing; de echte mailbox is ellen@ */
      username: 'ellen@praktijkkerstens.be',
      /** Naam van de mailprovider voor de privacyverklaring (bv. 'MXroute') */
      providerName: 'MXroute',
    },
    /** Turnstile site key (publiek), widget "Praktijk Kerstens contactformulier" */
    turnstileSiteKey: '0x4AAAAAAGrTqWrg3qtuyEAB',
  },

  /**
   * Google Analytics 4. Leeg = geen tracking en geen cookiebanner.
   * Ingevuld = cookiebanner verschijnt, GA laadt pas na toestemming.
   */
  analytics: {
    ga4Id: '',
    /** Meta-pixel-id. Ook de CSP in public/_headers aanvullen (zie CookieBanner.astro). */
    metaPixelId: '',
  },

  /**
   * Privacyverklaring: wordt automatisch opgebouwd uit de instellingen hierboven.
   * Hier alleen aanvullen wat niet af te leiden is.
   */
  privacy: {
    /** Datum van de laatste wijziging (JJJJ-MM-DD) */
    updated: '2026-12-17',
    /** Hoe lang berichten via het formulier bewaard worden. Afstemmen met de klant. */
    retention: 'zolang nodig is om je vraag te behandelen en eventuele opvolging te verzorgen',
    /** Ingesloten inhoud via <Embed> (laadt pas na een klik): 'youtube' en/of 'maps' */
    embeds: [] as ('youtube' | 'maps')[],
    /** Extra diensten die persoonsgegevens verwerken (bv. een boekingstool, ingesloten YouTube-video's) */
    extraProcessors: [] as { name: string; purpose: string; url: string }[],
  },
};

export type Site = typeof site;
