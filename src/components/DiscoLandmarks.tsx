/**
 * H1 refined landmark artwork (user-approved 2026-12-16): each
 * electricity provider's city symbol as a reference-based SVG
 * silhouette on a dusk gradient strip. Static, trusted markup
 * authored in-repo (from ~/workspace/mybill-disco-h1-refined.html);
 * TESCO = Bab-e-Khyber (tribal districts), K-Electric = Mazar-e-Quaid.
 */
export interface DiscoLandmark {
  caption: string;
  gradient: string;
  svg: string;
}

export const DISCO_LANDMARKS: Record<string, DiscoLandmark> = {
  iesco: {
    caption: "Faisal Mosque",
    gradient: "linear-gradient(100deg,#0d2f3f,#17708a 48%,#f2b04a)",
    svg: "<svg aria-hidden=\"true\" focusable=\"false\" style=\"width:100%;height:100%;display:block\" viewBox=\"0 0 320 122\"><g fill=\"${D}\"><path d=\"M128 112l4-84 3 84zM158 112l4-96 3 96zM232 112l3-96 4 96zM262 112l3-84 4 84z\"/><path d=\"M198 22l58 78H140z\"/><path d=\"M198 22l20 78h-40z\" opacity=\".75\"/><rect x=\"132\" y=\"100\" width=\"132\" height=\"12\"/></g><path d=\"M198 22v78M168 62l30-40 30 40\" stroke=\"${G}\" stroke-width=\"1.6\" fill=\"none\" opacity=\".85\"/><path d=\"M190 112v-22a8 8 0 0 1 16 0v22z\" fill=\"${W}\"/></svg>",
  },
  lesco: {
    caption: "Minar-e-Pakistan",
    gradient: "linear-gradient(100deg,#123f27,#1d7a4a 45%,#e8a33d)",
    svg: "<svg aria-hidden=\"true\" focusable=\"false\" style=\"width:100%;height:100%;display:block\" viewBox=\"0 0 320 122\"><g fill=\"${D}\"><path d=\"M118 112h150l-8-8H126z\"/><path d=\"M132 104h122l-6-7H138z\"/><path d=\"M150 97c14-16 30-22 43-20-16 4-26 12-31 20z\"/><path d=\"M236 97c-14-16-30-22-43-20 16 4 26 12 31 20z\"/><path d=\"M186 97c3-30 5-58 7-82h3c2 24 4 52 7 82z\"/><path d=\"M188 20h13l-2-6h-9z\"/></g><path d=\"M201 4a7 7 0 1 0 5 12 9 9 0 1 1-5-12z\" fill=\"${G}\"/><path d=\"M214 2l1.6 3.4L219 6l-2.6 2.4.7 3.6L214 10.2 210.9 12l.7-3.6L209 6l3.4-.6z\" fill=\"${G}\"/><path d=\"M193 30c1 22 1 44 0 64\" stroke=\"${G}\" stroke-width=\"1.6\" fill=\"none\" opacity=\".8\"/></svg>",
  },
  mepco: {
    caption: "Shah Rukn-e-Alam",
    gradient: "linear-gradient(100deg,#4a2c14,#a86a2c 48%,#f4c95d)",
    svg: "<svg aria-hidden=\"true\" focusable=\"false\" style=\"width:100%;height:100%;display:block\" viewBox=\"0 0 320 122\"><g fill=\"${D}\"><rect x=\"104\" y=\"88\" width=\"192\" height=\"24\"/><path d=\"M104 88l10-8 10 8 10-8 10 8 10-8 10 8 10-8 10 8 10-8 10 8 10-8 10 8 10-8 10 8 10-8 10 8 10-8 10 8 8-6v14H104z\"/><rect x=\"164\" y=\"52\" width=\"72\" height=\"42\"/><path d=\"M200 14c16 12 24 24 24 38H176c0-14 8-26 24-38z\"/><rect x=\"197\" y=\"4\" width=\"6\" height=\"12\"/><rect x=\"150\" y=\"58\" width=\"12\" height=\"36\"/><rect x=\"238\" y=\"58\" width=\"12\" height=\"36\"/><path d=\"M148 58a8 9 0 0 1 16 0zM236 58a8 9 0 0 1 16 0z\"/></g><g fill=\"${W}\"><path d=\"M192 94V74a8 8 0 0 1 16 0v20z\"/><path d=\"M172 94V78a6 6 0 0 1 12 0v16zM216 94V78a6 6 0 0 1 12 0v16z\"/></g></svg>",
  },
  fesco: {
    caption: "Ghanta Ghar",
    gradient: "linear-gradient(100deg,#3a2340,#8a4a6b 48%,#f0a04b)",
    svg: "<svg aria-hidden=\"true\" focusable=\"false\" style=\"width:100%;height:100%;display:block\" viewBox=\"0 0 320 122\"><g fill=\"${D}\"><rect x=\"112\" y=\"82\" width=\"176\" height=\"30\"/><rect x=\"176\" y=\"34\" width=\"48\" height=\"78\"/><rect x=\"168\" y=\"28\" width=\"64\" height=\"8\"/><path d=\"M184 28a16 14 0 0 1 32 0z\"/><rect x=\"197\" y=\"6\" width=\"6\" height=\"10\"/><circle cx=\"200\" cy=\"52\" r=\"11\" fill=\"${W}\"/><path d=\"M200 45v7l5 3\" stroke=\"${D}\" stroke-width=\"2.4\" fill=\"none\"/></g><g fill=\"${W}\"><path d=\"M192 112V88a8 8 0 0 1 16 0v24z\"/><path d=\"M128 112v-16a7 7 0 0 1 14 0v16zM152 112v-16a7 7 0 0 1 14 0v16zM234 112v-16a7 7 0 0 1 14 0v16zM258 112v-16a7 7 0 0 1 14 0v16z\"/></g><g fill=\"${D}\"><rect x=\"120\" y=\"70\" width=\"14\" height=\"16\"/><rect x=\"266\" y=\"70\" width=\"14\" height=\"16\"/><path d=\"M118 70a9 8 0 0 1 18 0zM264 70a9 8 0 0 1 18 0z\"/></g></svg>",
  },
  gepco: {
    caption: "Sheranwala Gate",
    gradient: "linear-gradient(100deg,#1d3a1d,#4a8a3a 48%,#f2c14e)",
    svg: "<svg aria-hidden=\"true\" focusable=\"false\" style=\"width:100%;height:100%;display:block\" viewBox=\"0 0 320 122\"><g fill=\"${D}\"><rect x=\"108\" y=\"76\" width=\"184\" height=\"36\"/><rect x=\"164\" y=\"40\" width=\"72\" height=\"72\"/><rect x=\"156\" y=\"34\" width=\"88\" height=\"9\"/><rect x=\"126\" y=\"56\" width=\"18\" height=\"56\"/><rect x=\"256\" y=\"56\" width=\"18\" height=\"56\"/><path d=\"M124 56a11 10 0 0 1 22 0zM254 56a11 10 0 0 1 22 0z\"/><path d=\"M186 34a14 12 0 0 1 28 0z\"/><rect x=\"197\" y=\"14\" width=\"6\" height=\"10\"/></g><path d=\"M184 112V76a16 16 0 0 1 32 0v36z\" fill=\"${W}\"/><g fill=\"${W}\"><path d=\"M172 66v-8a5 5 0 0 1 10 0v8zM218 66v-8a5 5 0 0 1 10 0v8z\"/></g></svg>",
  },
  pesco: {
    caption: "Bala Hisar Fort",
    gradient: "linear-gradient(100deg,#14243f,#31598a 48%,#e99a4b)",
    svg: "<svg aria-hidden=\"true\" focusable=\"false\" style=\"width:100%;height:100%;display:block\" viewBox=\"0 0 320 122\"><path d=\"M92 112c30-34 62-52 108-54 44-2 78 16 108 54z\" fill=\"${D}\" opacity=\".55\"/><g fill=\"${D}\"><path d=\"M128 78h144l-6 20H136z\"/><path d=\"M128 78l10-8 10 8 10-8 10 8 10-8 10 8 10-8 10 8 10-8 10 8 10-8 10 8 10-8 10 8 4-4v12H128z\"/><rect x=\"138\" y=\"52\" width=\"20\" height=\"30\"/><rect x=\"242\" y=\"52\" width=\"20\" height=\"30\"/><path d=\"M136 52h24l-4-8h-16zM240 52h24l-4-8h-16z\"/><rect x=\"196\" y=\"30\" width=\"4\" height=\"34\"/></g><path d=\"M200 30l22 6-22 7z\" fill=\"${G}\"/><path d=\"M190 98V84a10 9 0 0 1 20 0v14z\" fill=\"${W}\"/></svg>",
  },
  hesco: {
    caption: "Pakka Qila",
    gradient: "linear-gradient(100deg,#40231c,#9a5638 48%,#f0b45a)",
    svg: "<svg aria-hidden=\"true\" focusable=\"false\" style=\"width:100%;height:100%;display:block\" viewBox=\"0 0 320 122\"><g fill=\"${D}\"><rect x=\"116\" y=\"58\" width=\"168\" height=\"54\"/><path d=\"M116 58l10-8 10 8 10-8 10 8 10-8 10 8 10-8 10 8 10-8 10 8 10-8 10 8 10-8 10 8 10-8 10 8 8-6v14H116z\"/><rect x=\"104\" y=\"46\" width=\"30\" height=\"66\" rx=\"12\"/><rect x=\"266\" y=\"46\" width=\"30\" height=\"66\" rx=\"12\"/><path d=\"M104 52l8-8 7 8 7-8 8 8v8h-30zM266 52l8-8 7 8 7-8 8 8v8h-30z\"/></g><path d=\"M188 112V82a12 12 0 0 1 24 0v30z\" fill=\"${W}\"/><g fill=\"${W}\"><rect x=\"114\" y=\"66\" width=\"6\" height=\"12\" rx=\"3\"/><rect x=\"280\" y=\"66\" width=\"6\" height=\"12\" rx=\"3\"/><rect x=\"150\" y=\"70\" width=\"6\" height=\"12\" rx=\"3\"/><rect x=\"244\" y=\"70\" width=\"6\" height=\"12\" rx=\"3\"/></g></svg>",
  },
  hazeco: {
    caption: "Ilyasi Mosque",
    gradient: "linear-gradient(100deg,#0f3524,#2a7a5a 48%,#b8d97a)",
    svg: "<svg aria-hidden=\"true\" focusable=\"false\" style=\"width:100%;height:100%;display:block\" viewBox=\"0 0 320 122\"><path d=\"M84 112c36-40 76-56 118-52 42 4 76 24 104 52z\" fill=\"${D}\" opacity=\".55\"/><path d=\"M96 112c30-26 64-38 104-36 38 2 72 14 100 36z\" fill=\"${D}\"/><g fill=\"${D}\"><rect x=\"182\" y=\"66\" width=\"44\" height=\"34\"/><path d=\"M204 42c11 8 16 16 16 24h-32c0-8 5-16 16-24z\"/><rect x=\"166\" y=\"56\" width=\"8\" height=\"44\"/><rect x=\"234\" y=\"56\" width=\"8\" height=\"44\"/><path d=\"M164 56a6 7 0 0 1 12 0zM232 56a6 7 0 0 1 12 0z\"/></g><path d=\"M196 100V84a8 8 0 0 1 16 0v16z\" fill=\"${W}\"/><g fill=\"#0a1f12\"><path d=\"M128 104l9-30 9 30zM146 106l8-24 8 24zM256 104l9-30 9 30zM274 106l8-22 8 22z\"/></g></svg>",
  },
  sepco: {
    caption: "Lansdowne Bridge",
    gradient: "linear-gradient(100deg,#0c3a3a,#178a7a 48%,#f2c14e)",
    svg: "<svg aria-hidden=\"true\" focusable=\"false\" style=\"width:100%;height:100%;display:block\" viewBox=\"0 0 320 122\"><rect x=\"92\" y=\"96\" width=\"220\" height=\"26\" fill=\"#0b3a4a\" opacity=\".65\"/><path d=\"M104 96C150 34 250 34 296 96\" stroke=\"${D}\" stroke-width=\"7\" fill=\"none\"/><path d=\"M104 96C150 48 250 48 296 96\" stroke=\"${D}\" stroke-width=\"3\" fill=\"none\"/><g stroke=\"${D}\" stroke-width=\"3\"><path d=\"M128 74v22M156 58v38M184 50v46M216 50v46M244 58v38M272 74v22\"/><path d=\"M128 74l28 22M156 58l28 38M216 96l28-38M244 96l28-22\"/></g><rect x=\"96\" y=\"92\" width=\"208\" height=\"7\" fill=\"${D}\"/><g fill=\"${D}\"><rect x=\"100\" y=\"70\" width=\"12\" height=\"26\"/><rect x=\"288\" y=\"70\" width=\"12\" height=\"26\"/><path d=\"M98 70h16l-3-7h-10zM286 70h16l-3-7h-10z\"/></g><path d=\"M110 108h34M168 112h44M238 108h38\" stroke=\"${W}\" stroke-width=\"2.4\" stroke-linecap=\"round\" opacity=\".8\"/></svg>",
  },
  qesco: {
    caption: "Hanna Hills",
    gradient: "linear-gradient(100deg,#23233f,#5a5a9a 48%,#f0a86b)",
    svg: "<svg aria-hidden=\"true\" focusable=\"false\" style=\"width:100%;height:100%;display:block\" viewBox=\"0 0 320 122\"><path d=\"M84 112l52-66 34 34 30-48 48 52 24-26 34 54z\" fill=\"${D}\" opacity=\".6\"/><path d=\"M104 112l44-44 30 26 28-34 44 40 20-18 36 30z\" fill=\"${D}\"/><path d=\"M200 32l10 14-10-4-9 5zM136 46l8 10-8-3-7 4z\" fill=\"#fff\" opacity=\".9\"/><rect x=\"84\" y=\"106\" width=\"222\" height=\"16\" fill=\"#123a4a\" opacity=\".7\"/><path d=\"M116 113h40M184 116h52M256 113h34\" stroke=\"${W}\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><g fill=\"${D}\"><path d=\"M150 106l7-20 7 20zM238 106l7-22 7 22zM272 106l6-16 6 16z\"/></g></svg>",
  },
  tesco: {
    caption: "Bab-e-Khyber",
    gradient: "linear-gradient(100deg,#2e2118,#7a5a34 48%,#e8b04b)",
    svg: "<svg aria-hidden=\"true\" focusable=\"false\" style=\"width:100%;height:100%;display:block\" viewBox=\"0 0 320 122\"><path d=\"M84 112l46-58 30 30 34-52 44 56 22-24 46 48z\" fill=\"#0e2418\" opacity=\".55\"/><g fill=\"#0e2418\"><rect x=\"150\" y=\"52\" width=\"100\" height=\"60\"/><rect x=\"142\" y=\"42\" width=\"20\" height=\"70\"/><rect x=\"238\" y=\"42\" width=\"20\" height=\"70\"/><path d=\"M140 42h24l-4-10h-16zM236 42h24l-4-10h-16z\"/><rect x=\"146\" y=\"30\" width=\"12\" height=\"14\"/><rect x=\"242\" y=\"30\" width=\"12\" height=\"14\"/><path d=\"M144 30a8 7 0 0 1 16 0zM240 30a8 7 0 0 1 16 0z\"/></g><path d=\"M182 112V78a18 18 0 0 1 36 0v34z\" fill=\"#ffe9a8\"/><path d=\"M200 58l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z\" fill=\"#f5c542\"/></svg>",
  },
  ke: {
    caption: "Mazar-e-Quaid",
    gradient: "linear-gradient(100deg,#10243a,#1d5a4a 48%,#f2c14e)",
    svg: "<svg aria-hidden=\"true\" focusable=\"false\" style=\"width:100%;height:100%;display:block\" viewBox=\"0 0 320 122\"><g fill=\"#0e2418\"><rect x=\"126\" y=\"92\" width=\"148\" height=\"20\"/><path d=\"M146 92l14-18h80l14 18z\"/><path d=\"M200 26c24 14 36 30 36 48H164c0-18 12-34 36-48z\"/><rect x=\"197\" y=\"12\" width=\"6\" height=\"16\"/><rect x=\"132\" y=\"62\" width=\"10\" height=\"34\"/><rect x=\"258\" y=\"62\" width=\"10\" height=\"34\"/><path d=\"M130 62a7 8 0 0 1 14 0zM256 62a7 8 0 0 1 14 0z\"/></g><path d=\"M207 2a7 7 0 1 0 5 12 9 9 0 1 1-5-12z\" fill=\"#f5c542\"/><g fill=\"#ffe9a8\"><path d=\"M190 112V90a10 10 0 0 1 20 0v22z\"/><path d=\"M162 112v-14a7 7 0 0 1 14 0v14zM224 112v-14a7 7 0 0 1 14 0v14z\"/></g></svg>",
  },
};
