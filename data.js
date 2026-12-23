window.BM = {
  contact: "vorayotekaewchit@outlook.com",

  items: [
    {
      id: "BM-01",
      cat: "GARMENT",
      title: "Coated denim shell",
      price: 200,
      note: "Re-hung sleeve · camionneur neck · bouton couvert",
      art: "shell",
      year: 2026,
      edition: "01/12",
      material: "Coated denim · polyamide support",
      construction: "Re-hung sleeve, camionneur neck, covered buttons",
      placement: "Outer shell",
      process: "Cut in Paris, wax-coated after assembly",
      version: 3,
      updated: "26-12-23",
      related: ["BM-02", "BM-03"],
      body: "The first garment in the catalogue. A short coated shell with a re-hung sleeve and a camionneur neck. Built as the outer layer for BM-02 and BM-03."
    },
    {
      id: "BM-02",
      cat: "GARMENT",
      title: "Taille centrée trouser",
      price: 140,
      note: "Laine peignée · polyamide waist tape · dégradé hem",
      art: "trouser",
      year: 2026,
      edition: "01/18",
      material: "Worsted wool · polyamide waist tape",
      construction: "Centred waist, concealed snap, dégradé hem",
      placement: "Lower body",
      process: "Pattern cut long, hem faded after make",
      version: 2,
      updated: "26-12-18",
      related: ["BM-01", "BM-03"],
      body: "A long trouser with a centred waist. The hem is faded after construction so the wool reads lighter at the floor."
    },
    {
      id: "BM-03",
      cat: "GARMENT",
      title: "Benny lyocell base",
      price: 60,
      note: "Cotton/lyocell · raw gussets",
      art: "base",
      year: 2026,
      edition: "01/30",
      material: "Cotton / lyocell",
      construction: "Raw gussets, fluid under-layer",
      placement: "Base layer",
      process: "Washed once, left unfinished at the gusset",
      version: 1,
      updated: "26-12-12",
      related: ["BM-01", "BM-02"],
      body: "A quiet base layer meant to sit under the shell. Cotton and lyocell, raw gussets, no hardware."
    },
    {
      id: "BM-04",
      cat: "FLASH",
      title: "Hyphae flash A4",
      price: 80,
      note: "Dotwork · Perlin contour · Paris placement",
      art: "flash",
      year: 2026,
      edition: "01/05",
      material: "Stencil paper · A4",
      construction: "Dotwork field on a Perlin contour",
      placement: "Sternum or lateral rib",
      process: "Drawn as a 3×3 hyphae study, then reduced to flash",
      version: 4,
      updated: "26-12-21",
      related: ["BM-05"],
      body: "A stencil-ready stipple sheet. The contour comes from a Perlin study; the dots keep the line from closing."
    },
    {
      id: "BM-05",
      cat: "FLASH",
      title: "Reliquary sigil IV",
      price: 80,
      note: "Engraving hatch · limb wrap",
      art: "sigil",
      year: 2026,
      edition: "01/03",
      material: "Stencil paper",
      construction: "Radial hatch around a closed centre",
      placement: "Limb wrap",
      process: "Fourth sigil in the reliquary set",
      version: 2,
      updated: "26-12-16",
      related: ["BM-04"],
      body: "A high-contrast sigil for wrapping a limb. The hatch is even, the centre stays solid."
    },
    {
      id: "BM-06",
      cat: "PRINT",
      title: "48.85°N dither plate",
      price: 40,
      note: "1-bit bitmap · cotton rag",
      art: "dither",
      year: 2026,
      edition: "01/25",
      material: "310gsm cotton rag",
      construction: "1-bit bitmap, no grey",
      placement: "Wall plate",
      process: "Paris coordinate reduced to a dither field",
      version: 1,
      updated: "26-12-09",
      related: ["BM-04"],
      body: "An archival plate of the Paris coordinate. One bit, cotton rag, edition of 25."
    }
  ],

  arts: {
    shell: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 240" fill="none" aria-hidden="true"><path d="M62 28h76l20 22-14 12 8 150H48L56 62 42 50l20-22Z" fill="#111"/><path d="M84 28c2 14 9 22 16 22s14-8 16-22" stroke="#fff" stroke-width="3"/><path d="M100 50v162" stroke="#fff" stroke-width="2"/></svg>`,
    trouser: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 240" fill="none" aria-hidden="true"><path d="M70 26h60v22l-6 8 10 158h-28l-6-92-6 92H66L76 56l-6-8V26Z" fill="#111"/><path d="M78 48h44" stroke="#fff" stroke-width="2"/></svg>`,
    base: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 240" fill="none" aria-hidden="true"><path d="M68 48h64l24 22-18 12v108H62V82L44 70l24-22Z" fill="#111"/><path d="M86 48c2 12 8 18 14 18s12-6 14-18" stroke="#fff" stroke-width="3"/></svg>`,
    flash: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 240" fill="none" aria-hidden="true"><rect x="48" y="28" width="104" height="184" stroke="#111" stroke-width="2"/><g fill="#111"><circle cx="78" cy="78" r="2"/><circle cx="100" cy="70" r="2"/><circle cx="122" cy="82" r="2"/><circle cx="88" cy="104" r="2"/><circle cx="112" cy="108" r="2"/><circle cx="74" cy="132" r="2"/><circle cx="100" cy="128" r="2"/><circle cx="126" cy="136" r="2"/><circle cx="90" cy="158" r="2"/><circle cx="114" cy="162" r="2"/><circle cx="100" cy="184" r="2"/></g></svg>`,
    sigil: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 240" fill="none" aria-hidden="true"><circle cx="100" cy="120" r="54" stroke="#111" stroke-width="2"/><path d="M100 66v108M46 120h108M64 84l72 72M136 84 64 156" stroke="#111" stroke-width="2"/><circle cx="100" cy="120" r="8" fill="#111"/></svg>`,
    dither: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 240" fill="none" aria-hidden="true"><rect x="46" y="36" width="108" height="168" fill="#111"/><g fill="#fff"><rect x="58" y="52" width="8" height="8"/><rect x="78" y="52" width="8" height="8"/><rect x="118" y="52" width="8" height="8"/><rect x="68" y="72" width="8" height="8"/><rect x="98" y="72" width="8" height="8"/><rect x="128" y="72" width="8" height="8"/><rect x="58" y="92" width="8" height="8"/><rect x="88" y="92" width="8" height="8"/><rect x="118" y="92" width="8" height="8"/><rect x="78" y="112" width="8" height="8"/><rect x="108" y="112" width="8" height="8"/><rect x="138" y="112" width="8" height="8"/><rect x="58" y="132" width="8" height="8"/><rect x="98" y="132" width="8" height="8"/><rect x="128" y="132" width="8" height="8"/><rect x="68" y="152" width="8" height="8"/><rect x="88" y="152" width="8" height="8"/><rect x="118" y="152" width="8" height="8"/><rect x="78" y="172" width="8" height="8"/><rect x="108" y="172" width="8" height="8"/></g></svg>`
  },

  euro(n) {
    return `€${n}`;
  },

  find(id) {
    return this.items.find((item) => item.id.toLowerCase() === String(id).toLowerCase());
  },

  bag() {
    return JSON.parse(localStorage.getItem("bm-bag") || "[]");
  },

  saveBag(bag) {
    localStorage.setItem("bm-bag", JSON.stringify(bag));
  }
};
