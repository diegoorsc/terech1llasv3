/**
 * translations.js — Sistema i18n ES/EN
 * Terechillas del Choapa · Torneo Delibera XV 2026
 *
 * Uso:
 *   <span data-i18n="nav.inicio">Inicio</span>
 *   i18n.setLang('en') / i18n.setLang('es')
 *   i18n.t('hero.titulo')
 */

const TRANSLATIONS = {
  es: {
    // ── NAV ────────────────────────────────────────────────────────────────
    "nav.inicio":          "Inicio",
    "nav.propuesta":       "Propuesta",
    "nav.fundamentos":     "Fundamentos",
    "nav.resumen":         "Resumen",
    "nav.patrocinadores":  "Patrocinadores",
    "nav.equipo":          "Equipo",
    "nav.noticias":        "Noticias",
    "nav.lang":            "EN",
    "nav.lang_aria":       "Cambiar idioma a inglés",
    "nav.menu_aria":       "Abrir menú de navegación",

    // ── FOOTER ─────────────────────────────────────────────────────────────
    "footer.proyecto":     "Proyecto de participación cívica · Torneo Delibera XV 2026",
    "footer.colegio":      "Colegio Santa Teresa · Illapel, Región de Coquimbo",
    "footer.derechos":     "Todos los derechos reservados",
    "footer.admin":        "Panel de administración",

    // ── INDEX — INICIO ──────────────────────────────────────────────────────
    "hero.supra":          "Torneo Delibera XV · 2026",
    "hero.titulo":         "Voces Jóvenes,\nImpacto Real",
    "hero.subtitulo":      "Una iniciativa de ley juvenil para que los municipios mineros prosperen junto a su territorio.",
    "hero.cta_propuesta":  "Ver Propuesta",
    "hero.cta_resumen":    "Leer Resumen",
    "hero.cta_pdf":        "Descargar IJL (PDF)",

    "problema.titulo":     "El Problema",
    "problema.subtitulo":  "Chile extrae riqueza minera del norte chico, pero las comunas que lo hacen posible ven muy poco de esa riqueza.",
    "problema.stat1":      "del royalty minero va a \"libre disposición\" sin destino garantizado a las comunas",
    "problema.stat1_num":  "100%",
    "problema.stat2":      "de las comunas mineras tienen Índice de Desarrollo Humano bajo la media nacional",
    "problema.stat2_num":  "60%",
    "problema.stat3":      "años lleva Illapel entre las comunas con mayor índice de pobreza de la región",
    "problema.stat3_num":  "+10",

    "propuesta_preview.titulo":   "Nuestra Propuesta",
    "propuesta_preview.cuerpo":   "Reformar la Ley N°21.591 para establecer destinos de gasto obligatorios: que el royalty minero financie directamente educación, salud, infraestructura y fondo intergeneracional en las comunas productoras.",
    "propuesta_preview.ver":      "Ver propuesta completa →",

    "noticias_preview.titulo":    "Últimas Noticias",
    "noticias_preview.ver":       "Ver todas las noticias →",
    "noticias_preview.sin":       "No hay noticias disponibles aún.",

    // ── PROPUESTA ───────────────────────────────────────────────────────────
    "propuesta.hero_supra":       "Iniciativa de Ley Juvenil",
    "propuesta.hero_titulo":      "Reforma al Royalty Minero",
    "propuesta.hero_sub":         "Ley N°21.591 · Destinos de Gasto Obligatorios",

    "propuesta.donut_titulo":     "Distribución del Royalty",
    "propuesta.donut_sub":        "Propuesta de destinos obligatorios de gasto",
    "propuesta.seg1_pct":         "20%",
    "propuesta.seg1_label":       "Educación",
    "propuesta.seg1_desc":        "Infraestructura escolar, becas y programas de capacitación técnica en comunas mineras.",
    "propuesta.seg2_pct":         "20%",
    "propuesta.seg2_label":       "Salud",
    "propuesta.seg2_desc":        "Postas rurales, equipamiento hospitalario y acceso a especialistas en zonas de extracción.",
    "propuesta.seg3_pct":         "10%",
    "propuesta.seg3_label":       "Infraestructura",
    "propuesta.seg3_desc":        "Vialidad, agua potable, alcantarillado y conectividad digital en territorios afectados.",
    "propuesta.seg4_pct":         "50%",
    "propuesta.seg4_label":       "Fondo Intergeneracional",
    "propuesta.seg4_desc":        "Ahorro soberano administrado regionalmente para el desarrollo post-minero del territorio.",

    "propuesta.articulo_titulo":  "Articulado Propuesto",
    "propuesta.art1_titulo":      "Artículo 1 · Objeto",
    "propuesta.art1_cuerpo":      "Modifícase la Ley N°21.591, que establece un royalty a la minería del cobre y del litio, incorporando destinos de gasto específicos y obligatorios para los ingresos percibidos por los municipios de comunas productoras, con el fin de garantizar desarrollo territorial sostenible.",
    "propuesta.art2_titulo":      "Artículo 2 · Distribución Municipal",
    "propuesta.art2_cuerpo":      "Los municipios de comunas productoras destinarán los recursos provenientes del royalty conforme a la siguiente distribución: a) 20% a Educación; b) 20% a Salud; c) 10% a Infraestructura y conectividad; d) 50% al Fondo de Desarrollo Intergeneracional Regional.",
    "propuesta.art3_titulo":      "Artículo 3 · Fondo Intergeneracional",
    "propuesta.art3_cuerpo":      "Créase el Fondo de Desarrollo Intergeneracional Regional (FDIR), administrado por el Gobierno Regional respectivo, destinado a financiar proyectos de diversificación económica y desarrollo post-minero del territorio, con horizonte de inversión de largo plazo no inferior a 20 años.",
    "propuesta.art4_titulo":      "Artículo 4 · Transparencia y Rendición",
    "propuesta.art4_cuerpo":      "Los municipios y Gobiernos Regionales deberán publicar trimestralmente informes de uso de los recursos del royalty, accesibles en plataformas digitales abiertas. La Contraloría General de la República supervisará el cumplimiento de esta norma.",

    // ── FUNDAMENTOS ─────────────────────────────────────────────────────────
    "fund.hero_supra":     "Bases Legales y Contexto",
    "fund.hero_titulo":    "Fundamentos de la Propuesta",
    "fund.hero_sub":       "Marco normativo, diagnóstico territorial y argumentación jurídica",

    "fund.marco_titulo":   "Marco Normativo",
    "fund.ley_titulo":     "Ley N°21.591 · Royalty Minero",
    "fund.ley_cuerpo":     "La Ley N°21.591, promulgada en 2023, establece un impuesto específico a la actividad minera del cobre y el litio. Si bien representa un avance en materia de distribución de riqueza, no contempla destinos de gasto obligatorios para las comunas donde se realiza la extracción.",
    "fund.const_titulo":   "Base Constitucional",
    "fund.const_cuerpo":   "El artículo 3° de la Constitución Política establece la autonomía municipal. Los artículos 111 y siguientes consagran el rol de los Gobiernos Regionales en el desarrollo armónico del territorio. Nuestra propuesta refuerza ambos principios.",
    "fund.ijl_titulo":     "Iniciativa de Ley Juvenil Completa",
    "fund.ijl_sub":        "Documento oficial presentado al Torneo Delibera XV · 2026",
    "fund.ijl_ver":        "Descargar documento completo (PDF) →",

    "fund.linea_titulo":   "Línea de Tiempo Legislativa",
    "fund.lt1_year":       "2019",
    "fund.lt1_titulo":     "Debate sobre royalty",
    "fund.lt1_desc":       "Primeras propuestas parlamentarias para establecer un royalty a la gran minería del cobre en Chile.",
    "fund.lt2_year":       "2021",
    "fund.lt2_titulo":     "Proyecto ingresado",
    "fund.lt2_desc":       "El proyecto de ley de royalty minero ingresa al Congreso Nacional para su tramitación legislativa.",
    "fund.lt3_year":       "2023",
    "fund.lt3_titulo":     "Promulgación Ley N°21.591",
    "fund.lt3_desc":       "Chile promulga la Ley del Royalty Minero, estableciendo un impuesto específico a la extracción de cobre y litio.",
    "fund.lt4_year":       "2025",
    "fund.lt4_titulo":     "Diagnóstico Terechillas",
    "fund.lt4_desc":       "El equipo Terechillas del Choapa identifica la ausencia de destinos de gasto obligatorios y formula la presente IJL.",
    "fund.lt5_year":       "2026",
    "fund.lt5_titulo":     "Torneo Delibera XV",
    "fund.lt5_desc":       "La IJL es presentada en el Torneo Delibera organizado por la Biblioteca del Congreso Nacional de Chile.",

    // ── RESUMEN ─────────────────────────────────────────────────────────────
    "resumen.hero_supra":  "Resumen Ejecutivo",
    "resumen.hero_titulo": "Síntesis de la Propuesta",
    "resumen.hero_sub":    "Reforma al royalty minero para el desarrollo territorial equitativo",

    "resumen.intro":       "Chile enfrenta una paradoja: las comunas que sostienen su industria minera —motor de la economía nacional— son muchas veces las más rezagadas en desarrollo humano. Illapel, en la Región de Coquimbo, es un ejemplo claro de esta inequidad.",
    "resumen.problema_t":  "El Problema Central",
    "resumen.problema_c":  "La Ley N°21.591 (Royalty Minero) distribuye ingresos a los municipios mineros, pero en modalidad de \"libre disposición\": sin destinos garantizados a educación, salud ni infraestructura. Esto permite que los recursos no lleguen a las necesidades más urgentes de las comunidades.",
    "resumen.solucion_t":  "Nuestra Solución",
    "resumen.solucion_c":  "Establecer destinos de gasto obligatorios en la ley, distribuyendo el royalty municipal en: 20% Educación · 20% Salud · 10% Infraestructura · 50% Fondo Intergeneracional Regional.",
    "resumen.impacto_t":   "Impacto Esperado",
    "resumen.impacto_c":   "Con esta reforma, cada peso del royalty minero tendrá un destino transparente y medible. Las comunas mineras podrán planificar inversión de largo plazo, reducir brechas de desarrollo y construir un futuro post-minero sostenible para sus habitantes.",
    "resumen.pdf_btn":     "Descargar IJL Completa (PDF)",

    // ── PATROCINADORES ──────────────────────────────────────────────────────
    "pat.hero_supra":      "Apoyo Institucional",
    "pat.hero_titulo":     "Patrocinadores",
    "pat.hero_sub":        "Autoridades que respaldan nuestra iniciativa de ley juvenil",
    "pat.aviso":           "Los nombres y cargos se muestran con fines informativos. No se publican documentos privados de patrocinio.",
    "pat.cargando":        "Cargando patrocinadores…",
    "pat.error":           "No se pudieron cargar los patrocinadores.",

    // ── EQUIPO ──────────────────────────────────────────────────────────────
    "equipo.hero_supra":   "Conoce al Equipo",
    "equipo.hero_titulo":  "Terechillas del Choapa",
    "equipo.hero_sub":     "Estudiantes del Colegio Santa Teresa de Illapel, Región de Coquimbo",
    "equipo.cargando":     "Cargando equipo…",
    "equipo.error":        "No se pudo cargar la información del equipo.",
    "equipo.colegio_alt":  "Logo Colegio Santa Teresa",
    "equipo.slogan":       "Jóvenes con voz, territorios con futuro",

    // ── NOTICIAS ────────────────────────────────────────────────────────────
    "news.hero_supra":     "Sala de Prensa",
    "news.hero_titulo":    "Noticias",
    "news.hero_sub":       "Avances, hitos y cobertura del proyecto",
    "news.cargando":       "Cargando noticias…",
    "news.error":          "No se pudieron cargar las noticias.",
    "news.sin":            "No hay noticias publicadas aún.",
    "news.leer":           "Leer más →",

    // ── ACCESIBILIDAD ───────────────────────────────────────────────────────
    "a11y.skip":           "Saltar al contenido principal",
  },

  en: {
    // ── NAV ────────────────────────────────────────────────────────────────
    "nav.inicio":          "Home",
    "nav.propuesta":       "Proposal",
    "nav.fundamentos":     "Foundations",
    "nav.resumen":         "Summary",
    "nav.patrocinadores":  "Sponsors",
    "nav.equipo":          "Team",
    "nav.noticias":        "News",
    "nav.lang":            "ES",
    "nav.lang_aria":       "Switch language to Spanish",
    "nav.menu_aria":       "Open navigation menu",

    // ── FOOTER ─────────────────────────────────────────────────────────────
    "footer.proyecto":     "Civic participation project · Delibera Tournament XV 2026",
    "footer.colegio":      "Colegio Santa Teresa · Illapel, Coquimbo Region",
    "footer.derechos":     "All rights reserved",
    "footer.admin":        "Admin panel",

    // ── INDEX — HOME ────────────────────────────────────────────────────────
    "hero.supra":          "Delibera Tournament XV · 2026",
    "hero.titulo":         "Young Voices,\nReal Impact",
    "hero.subtitulo":      "A youth bill initiative so mining municipalities thrive alongside their territory.",
    "hero.cta_propuesta":  "View Proposal",
    "hero.cta_resumen":    "Read Summary",
    "hero.cta_pdf":        "Download YBI (PDF)",

    "problema.titulo":     "The Problem",
    "problema.subtitulo":  "Chile extracts mining wealth from the Norte Chico, but the municipalities that make it possible see very little of that wealth.",
    "problema.stat1":      "of mining royalty goes to \"free disposal\" with no guaranteed allocation to municipalities",
    "problema.stat1_num":  "100%",
    "problema.stat2":      "of mining municipalities have a Human Development Index below the national average",
    "problema.stat2_num":  "60%",
    "problema.stat3":      "years Illapel has ranked among the highest poverty-rate municipalities in the region",
    "problema.stat3_num":  "+10",

    "propuesta_preview.titulo":   "Our Proposal",
    "propuesta_preview.cuerpo":   "Reform Law N°21.591 to establish mandatory spending destinations: royalty revenue must directly fund education, health, infrastructure, and an intergenerational fund in producing municipalities.",
    "propuesta_preview.ver":      "See full proposal →",

    "noticias_preview.titulo":    "Latest News",
    "noticias_preview.ver":       "View all news →",
    "noticias_preview.sin":       "No news available yet.",

    // ── PROPUESTA ───────────────────────────────────────────────────────────
    "propuesta.hero_supra":       "Youth Bill Initiative",
    "propuesta.hero_titulo":      "Mining Royalty Reform",
    "propuesta.hero_sub":         "Law N°21.591 · Mandatory Spending Destinations",

    "propuesta.donut_titulo":     "Royalty Distribution",
    "propuesta.donut_sub":        "Proposed mandatory spending destinations",
    "propuesta.seg1_pct":         "20%",
    "propuesta.seg1_label":       "Education",
    "propuesta.seg1_desc":        "School infrastructure, scholarships, and technical training programs in mining municipalities.",
    "propuesta.seg2_pct":         "20%",
    "propuesta.seg2_label":       "Health",
    "propuesta.seg2_desc":        "Rural health posts, hospital equipment and specialist access in extraction zones.",
    "propuesta.seg3_pct":         "10%",
    "propuesta.seg3_label":       "Infrastructure",
    "propuesta.seg3_desc":        "Roads, drinking water, sanitation and digital connectivity in affected territories.",
    "propuesta.seg4_pct":         "50%",
    "propuesta.seg4_label":       "Intergenerational Fund",
    "propuesta.seg4_desc":        "Sovereign savings, regionally managed, for the territory's post-mining development.",

    "propuesta.articulo_titulo":  "Proposed Articles",
    "propuesta.art1_titulo":      "Article 1 · Purpose",
    "propuesta.art1_cuerpo":      "Law N°21.591, which establishes a royalty on copper and lithium mining, is hereby amended to incorporate specific and mandatory spending destinations for revenues received by municipalities of producing communes, to guarantee sustainable territorial development.",
    "propuesta.art2_titulo":      "Article 2 · Municipal Distribution",
    "propuesta.art2_cuerpo":      "Municipalities of producing communes shall allocate royalty resources as follows: a) 20% to Education; b) 20% to Health; c) 10% to Infrastructure and connectivity; d) 50% to the Regional Intergenerational Development Fund.",
    "propuesta.art3_titulo":      "Article 3 · Intergenerational Fund",
    "propuesta.art3_cuerpo":      "The Regional Intergenerational Development Fund (FDIR) is hereby established, administered by the respective Regional Government, to finance economic diversification and post-mining development projects, with a long-term investment horizon of no less than 20 years.",
    "propuesta.art4_titulo":      "Article 4 · Transparency and Accountability",
    "propuesta.art4_cuerpo":      "Municipalities and Regional Governments shall publish quarterly reports on royalty resource use, accessible on open digital platforms. The Office of the Comptroller General shall supervise compliance with this provision.",

    // ── FUNDAMENTOS ─────────────────────────────────────────────────────────
    "fund.hero_supra":     "Legal Bases and Context",
    "fund.hero_titulo":    "Foundations of the Proposal",
    "fund.hero_sub":       "Regulatory framework, territorial diagnosis and legal argumentation",

    "fund.marco_titulo":   "Regulatory Framework",
    "fund.ley_titulo":     "Law N°21.591 · Mining Royalty",
    "fund.ley_cuerpo":     "Law N°21.591, enacted in 2023, establishes a specific tax on copper and lithium mining. While it represents progress in wealth distribution, it does not include mandatory spending destinations for the municipalities where extraction takes place.",
    "fund.const_titulo":   "Constitutional Basis",
    "fund.const_cuerpo":   "Article 3 of the Political Constitution establishes municipal autonomy. Articles 111 et seq. enshrine the role of Regional Governments in the harmonious development of the territory. Our proposal reinforces both principles.",
    "fund.ijl_titulo":     "Full Youth Bill Initiative",
    "fund.ijl_sub":        "Official document submitted to Delibera Tournament XV · 2026",
    "fund.ijl_ver":        "Download full document (PDF) →",

    "fund.linea_titulo":   "Legislative Timeline",
    "fund.lt1_year":       "2019",
    "fund.lt1_titulo":     "Royalty debate",
    "fund.lt1_desc":       "First parliamentary proposals to establish a royalty on large-scale copper mining in Chile.",
    "fund.lt2_year":       "2021",
    "fund.lt2_titulo":     "Bill submitted",
    "fund.lt2_desc":       "The mining royalty bill is submitted to the National Congress for legislative consideration.",
    "fund.lt3_year":       "2023",
    "fund.lt3_titulo":     "Law N°21.591 enacted",
    "fund.lt3_desc":       "Chile enacts the Mining Royalty Law, establishing a specific tax on copper and lithium extraction.",
    "fund.lt4_year":       "2025",
    "fund.lt4_titulo":     "Terechillas diagnosis",
    "fund.lt4_desc":       "The Terechillas del Choapa team identifies the absence of mandatory spending destinations and drafts this Youth Bill Initiative.",
    "fund.lt5_year":       "2026",
    "fund.lt5_titulo":     "Delibera Tournament XV",
    "fund.lt5_desc":       "The Youth Bill Initiative is presented at the Delibera Tournament organized by Chile's National Library of Congress.",

    // ── RESUMEN ─────────────────────────────────────────────────────────────
    "resumen.hero_supra":  "Executive Summary",
    "resumen.hero_titulo": "Proposal Overview",
    "resumen.hero_sub":    "Mining royalty reform for equitable territorial development",

    "resumen.intro":       "Chile faces a paradox: the municipalities that sustain its mining industry — the engine of the national economy — are often the most lagging in human development. Illapel, in the Coquimbo Region, is a clear example of this inequity.",
    "resumen.problema_t":  "The Core Problem",
    "resumen.problema_c":  "Law N°21.591 (Mining Royalty) distributes revenue to mining municipalities in \"free disposal\" mode: without guaranteed allocations to education, health or infrastructure. This allows resources to miss the communities' most pressing needs.",
    "resumen.solucion_t":  "Our Solution",
    "resumen.solucion_c":  "Establish mandatory spending destinations in law, distributing the municipal royalty as: 20% Education · 20% Health · 10% Infrastructure · 50% Regional Intergenerational Fund.",
    "resumen.impacto_t":   "Expected Impact",
    "resumen.impacto_c":   "With this reform, every peso of mining royalty will have a transparent and measurable destination. Mining municipalities will be able to plan long-term investment, reduce development gaps, and build a sustainable post-mining future for their residents.",
    "resumen.pdf_btn":     "Download Full YBI (PDF)",

    // ── PATROCINADORES ──────────────────────────────────────────────────────
    "pat.hero_supra":      "Institutional Support",
    "pat.hero_titulo":     "Sponsors",
    "pat.hero_sub":        "Authorities endorsing our youth bill initiative",
    "pat.aviso":           "Names and positions are shown for informational purposes only. Private sponsorship documents are not published.",
    "pat.cargando":        "Loading sponsors…",
    "pat.error":           "Could not load sponsors.",

    // ── EQUIPO ──────────────────────────────────────────────────────────────
    "equipo.hero_supra":   "Meet the Team",
    "equipo.hero_titulo":  "Terechillas del Choapa",
    "equipo.hero_sub":     "Students from Colegio Santa Teresa de Illapel, Coquimbo Region",
    "equipo.cargando":     "Loading team…",
    "equipo.error":        "Could not load team information.",
    "equipo.colegio_alt":  "Colegio Santa Teresa logo",
    "equipo.slogan":       "Young voices, territories with a future",

    // ── NOTICIAS ────────────────────────────────────────────────────────────
    "news.hero_supra":     "Press Room",
    "news.hero_titulo":    "News",
    "news.hero_sub":       "Progress, milestones and project coverage",
    "news.cargando":       "Loading news…",
    "news.error":          "Could not load news.",
    "news.sin":            "No news published yet.",
    "news.leer":           "Read more →",

    // ── ACCESIBILIDAD ───────────────────────────────────────────────────────
    "a11y.skip":           "Skip to main content",
  }
};

// ─── Motor i18n ──────────────────────────────────────────────────────────────
const i18n = (() => {
  const STORAGE_KEY = "tc_lang";
  let current = localStorage.getItem(STORAGE_KEY) || "es";

  function t(key) {
    return (TRANSLATIONS[current] && TRANSLATIONS[current][key]) ||
           (TRANSLATIONS["es"][key]) ||
           key;
  }

  function applyAll() {
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      const val = t(key);
      if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
        el.setAttribute("placeholder", val);
      } else if (el.hasAttribute("data-i18n-aria")) {
        el.setAttribute("aria-label", val);
      } else {
        // Preserve newlines as <br>
        el.innerHTML = val.replace(/\n/g, "<br>");
      }
    });
    // aria-label shortcuts
    document.querySelectorAll("[data-i18n-aria]").forEach(el => {
      const key = el.getAttribute("data-i18n-aria");
      el.setAttribute("aria-label", t(key));
    });
    // Update html lang attribute
    document.documentElement.lang = current;
    // Update lang toggle button text
    const btn = document.getElementById("lang-toggle");
    if (btn) btn.textContent = t("nav.lang");
  }

  function setLang(lang) {
    if (!TRANSLATIONS[lang]) return;
    current = lang;
    localStorage.setItem(STORAGE_KEY, lang);
    applyAll();
    // Dispatch event so other modules can react
    window.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));
  }

  function getLang() { return current; }

  function init() {
    applyAll();
    const btn = document.getElementById("lang-toggle");
    if (btn) {
      btn.addEventListener("click", () => {
        setLang(current === "es" ? "en" : "es");
      });
    }
  }

  return { t, setLang, getLang, init, applyAll };
})();

// Auto-init when DOM ready (if loaded via <script defer>)
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => i18n.init());
} else {
  i18n.init();
}
