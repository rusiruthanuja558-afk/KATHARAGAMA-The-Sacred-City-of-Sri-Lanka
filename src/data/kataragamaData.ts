import { BilingualText, PlaceCategory } from '../utils/sanctuaryLogic';

// Exact generated asset paths from Phase 1
export const IMAGES = {
  hero: '/src/assets/images/hero_kataragama_sunset_1798380712776.jpg',
  kiriVehera: '/src/assets/images/kiri_vehera_stupa_1798380714240.jpg',
  devalaya: '/src/assets/images/devalaya_lamps_ritual_1798380712420.jpg',
  menikGanga: '/src/assets/images/menik_ganga_dawn_1798380713967.jpg',
  yalaWildlife: '/src/assets/images/yala_wildlife_scene_1798380716605.jpg',
  esalaPerahera: '/src/assets/images/esala_perahera_fire_1798380716595.jpg',
} as const;

export interface SacredPlace {
  id: string;
  order: string;
  category: Exclude<PlaceCategory, 'all'>;
  name: BilingualText;
  shortLabel: BilingualText;
  subtitle: BilingualText;
  description: BilingualText;
  heritageNote: BilingualText;
  traditions: BilingualText[];
  image?: string;
  imagePosition?: string;
  artVariant?: 'sella' | 'bodhiya' | 'city';
  mapTargetId: string;
  coordsLabel?: string;
}

export interface HistoryChapter {
  id: string;
  index: string;
  kicker: BilingualText;
  title: BilingualText;
  body: BilingualText;
  highlight: BilingualText;
  image: string;
  imageAlt: BilingualText;
}

export interface WildlifeItem {
  id: string;
  name: BilingualText;
  habitat: BilingualText;
  description: BilingualText;
  iconKey: 'elephant' | 'peacock' | 'deer' | 'bird' | 'forest' | 'river';
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: BilingualText;
  title: BilingualText;
  caption: BilingualText;
  location: BilingualText;
  objectPosition?: string;
}

export interface MapDestination {
  id: string;
  lat: number;
  lng: number;
  category: 'shrine' | 'buddhist' | 'river' | 'wildlife';
  name: BilingualText;
  subtitle: BilingualText;
  description: BilingualText;
  image?: string;
  artVariant?: 'sella' | 'bodhiya';
}

export const NAV_ITEMS: Array<{ id: string; href: string; label: BilingualText }> = [
  { id: 'home', href: '#home', label: { en: 'Home', si: 'මුල් පිටුව' } },
  { id: 'sacred-places', href: '#sacred-places', label: { en: 'Sacred Places', si: 'පූජනීය ස්ථාන' } },
  { id: 'history', href: '#history', label: { en: 'History', si: 'ඉතිහාසය' } },
  { id: 'culture', href: '#culture', label: { en: 'Culture', si: 'සංස්කෘතිය' } },
  { id: 'nature', href: '#nature', label: { en: 'Nature', si: 'සොබාදහම' } },
  { id: 'gallery', href: '#gallery', label: { en: 'Gallery', si: 'ගැලරිය' } },
  { id: 'explore', href: '#explore', label: { en: 'Explore', si: 'සිතියම' } },
];

export const HERO_COPY = {
  title: { en: 'KATHARAGAMA', si: 'කතරගම' },
  subtitle: { en: 'The Sacred Heart of Sri Lanka', si: 'ශ්‍රී ලංකාවේ පූජනීය හදවත' },
  taglineSinhala: 'පූජනීයත්වය, ඉතිහාසය සහ සොබාදහම එක්වන පින්බිම.',
  taglineEnglish: 'Where sacred devotion, ancient history, and living wilderness converge along the Menik Ganga.',
  cta: { en: 'Explore Kataragama', si: 'කතරගම ගවේෂණය කරන්න' },
  secondaryCta: { en: 'View 3D Sanctuary', si: '3D පුදබිම නරඹන්න' },
  regionNote: {
    en: 'Monaragala District · Uva Province · Southern Dry Zone',
    si: 'මොණරාගල දිස්ත්‍රික්කය · ඌව පළාත · දකුණු වියළි කලාපය',
  },
};

export const SECTION_COPY = {
  sacredPlaces: {
    eyebrow: { en: 'Seven Pillars of Devotion', si: 'පූජනීය උරුමයේ ස්ථාන හත' },
    title: { en: 'Sacred Places', si: 'පූජනීය ස්ථාන' },
    description: {
      en: 'From ancient white stupas to torch-lit shrine courtyards and shaded river crossings, every precinct of Kataragama carries living reverence shared by diverse communities.',
      si: 'පුරාණ ධවල දාගැබ්වල සිට පහන් එළියෙන් දිදුලන දේවාල මළු සහ සිසිල් ගං ඉවුරු දක්වා කතරගම සෑම පුදබිමක්ම සියලු ජන කොටස්වල ගෞරවයට පාත්‍ර වූ පින්බිමකි.',
    },
    filters: [
      { id: 'all' as PlaceCategory, label: { en: 'All Places', si: 'සියල්ල' } },
      { id: 'shrines' as PlaceCategory, label: { en: 'Devalaya & Shrines', si: 'දේවාල පුදබිම්' } },
      { id: 'buddhist' as PlaceCategory, label: { en: 'Buddhist Heritage', si: 'බෞද්ධ උරුමය' } },
      { id: 'nature' as PlaceCategory, label: { en: 'River & Precinct', si: 'ගංගාව සහ නගරය' } },
    ],
    openDetail: { en: 'Read Heritage Guide', si: 'විස්තර කියවන්න' },
    viewOnMap: { en: 'Locate on Map', si: 'සිතියමේ බලන්න' },
    traditionsLabel: { en: 'Living Traditions', si: 'සජීවී සම්ප්‍රදායන්' },
    heritageLabel: { en: 'Historical Note', si: 'ඓතිහාසික සටහන' },
  },
  experience3d: {
    eyebrow: { en: 'Interactive Spatial Sanctuary', si: 'අන්තර්ක්‍රියාකාරී ත්‍රිමාණ අත්දැකීම' },
    title: { en: 'Sacred Architecture in 3D', si: 'ත්‍රිමාණ පුදබිම් පරිසරය' },
    description: {
      en: 'Orbit a lightweight architectural study uniting the Kiri Vehera stupa silhouette, the tiled Devalaya pavilion, sacred Bodhi canopy, oil-lamp terraces, and the quiet flow of Menik Ganga.',
      si: 'කිරි වෙහෙර දාගැබ, උළු සෙවිලි කළ දේවාල මණ්ඩපය, පූජනීය බෝධි සෙවණ, පහන් මළු සහ මැණික් ගඟේ නිසංසල ගලා යාම එක්තැන් කළ සැහැල්ලු ත්‍රිමාණ ආකෘතිය නරඹන්න.',
    },
    hint: { en: 'Drag to orbit · Scroll to zoom · H to toggle controls', si: 'කැරකැවීමට අදින්න · විශාලනයට රෝදය කරකවන්න' },
    hideControls: { en: 'Hide Controls', si: 'පාලක සඟවන්න' },
    showControls: { en: 'Show Controls', si: 'පාලක පෙන්වන්න' },
    resetView: { en: 'Reset View', si: 'මුල් දසුන' },
    cameras: [
      { id: 'overview', label: { en: 'Overview', si: 'සමස්ත දසුන' } },
      { id: 'stupa', label: { en: 'Stupa', si: 'දාගැබ' } },
      { id: 'devalaya', label: { en: 'Devalaya', si: 'දේවාලය' } },
      { id: 'river', label: { en: 'River', si: 'ගංගාව' } },
    ],
    atmospheres: [
      { id: 'dawn' as const, label: { en: 'Dawn', si: 'අරුණෝදය' } },
      { id: 'dusk' as const, label: { en: 'Dusk', si: 'සැන්දෑව' } },
      { id: 'midnight' as const, label: { en: 'Midnight', si: 'මැදියම' } },
    ],
  },
  history: {
    eyebrow: { en: 'Chronicles & Living Faith', si: 'වංශකථා සහ සජීවී ශ්‍රද්ධාව' },
    title: { en: 'History & Cultural Heritage', si: 'ඉතිහාසය සහ සංස්කෘතික උරුමය' },
    description: {
      en: 'Mentioned in the ancient Mahavamsa chronicle as Kajjaragama, Kataragama has endured for centuries as a shared sanctuary of Buddhists, Hindus, Muslims, and the indigenous Vedda community.',
      si: 'මහාවංශයේ කජ්ජරගාම නමින් සඳහන් වන කතරගම, බෞද්ධ, හින්දු, ඉස්ලාම් සහ ආදිවාසී වැදි ජනතාවගේ පොදු පූජනීය කේන්ද්‍රස්ථානයක් ලෙස සියවස් ගණනාවක් පුරා පවතින්නේය.',
    },
  },
  culture: {
    eyebrow: { en: 'Rhythm of the Sacred Year', si: 'වාර්ෂික පූජෝත්සව සහ චාරිත්‍ර' },
    title: { en: 'Esala Perahera & Rituals', si: 'ඇසළ පෙරහැර සහ චාරිත්‍ර වාරිත්‍ර' },
    description: {
      en: 'Each July and August, drums echo across the dry-zone forest as adorned tuskers, dancers, kavadi performers, and fire-walking devotees gather in ancient observance.',
      si: 'සෑම වසරකම ජූලි සහ අගෝස්තු මාසවලදී බෙර හඬ මධ්‍යයේ අලංකාර ඇතුන්, නර්තන ශිල්පීන්, කාවඩි නැටුම් සහ ගිනි පෑගීමේ චාරිත්‍ර සමඟ මහා ඇසළ පෙරහැර පැවැත්වේ.',
    },
  },
  nature: {
    eyebrow: { en: 'Sanctuary & Wilderness', si: 'වනජීවී සහ ස්වභාවික පරිසරය' },
    title: { en: 'Nature & Wildlife', si: 'සොබාදහම සහ වනජීවීන්' },
    description: {
      en: 'Bordered by Yala National Park and nourished by the Menik Ganga, Kataragama stands where quiet devotion meets one of Sri Lanka’s richest dry-zone ecosystems.',
      si: 'යාල ජාතික වනෝද්‍යානයෙන් වටවූත් මැණික් ගඟෙන් පෝෂණය වූත් කතරගම, අධ්‍යාත්මික නිහැඬියාව සහ ශ්‍රී ලංකාවේ සාරවත් වනජීවී පරිසරය එක්වන ස්ථානයයි.',
    },
  },
  gallery: {
    eyebrow: { en: 'Visual Archive', si: 'සිනමාත්මක ඡායාරූප එකතුව' },
    title: { en: 'Cinematic Photo Gallery', si: 'ඡායාරූප ගැලරිය' },
    description: {
      en: 'Two continuous horizons drifting across dusk oil lamps, white domes, morning river mist, and southern wilderness. Select any frame to inspect in full screen.',
      si: 'සැන්දෑ පහන් එළිය, ධවල දාගැබ, උදෑසන ගංගා මීදුම සහ වනජීවී දසුන් අතරින් ඔබ කැමති ඕනෑම ඡායාරූපයක් සම්පූර්ණ තිරයේ නරඹන්න.',
    },
    pauseHint: { en: 'Hover any frame to pause · Click to open fullscreen', si: 'නතර කිරීමට රූපය මත තබන්න · විශාල කිරීමට ක්ලික් කරන්න' },
  },
  map: {
    eyebrow: { en: 'Real-World Geography', si: 'සැබෑ භූගෝලීය පිහිටීම' },
    title: { en: 'Explore Kataragama Map', si: 'කතරගම අන්තර්ක්‍රියාකාරී සිතියම' },
    description: {
      en: 'Select any landmark to fly across verified coordinates spanning the main Devalaya, Kiri Vehera, Sella Kataragama, Menik Ganga, and Yala National Park.',
      si: 'රුහුණු මහා කතරගම දේවාලය, කිරි වෙහෙර, සෙල්ල කතරගම, මැණික් ගඟ සහ යාල ජාතික වනෝද්‍යානය ඇතුළු සැබෑ පිහිටීම් සිතියමෙන් ගවේෂණය කරන්න.',
    },
    distanceFromDevalaya: { en: 'From Maha Devalaya', si: 'මහා දේවාලයේ සිට දුර' },
    coordinatesLabel: { en: 'Coordinates', si: 'ඛණ්ඩාංක' },
    tileFallbackNote: {
      en: 'Interactive coordinate map rendered in offline grid mode when map tiles are unreachable.',
      si: 'සිතියම් ස්ථර ලබා ගත නොහැකි අවස්ථාවක සැබෑ ඛණ්ඩාංක ජාල සිතියම පෙන්වනු ලැබේ.',
    },
  },
  footer: {
    title: { en: 'KATHARAGAMA – THE SACRED CITY', si: 'කතරගම – පූජනීය නගරය' },
    tagline: {
      en: 'A digital tribute to the heritage, faith, river, and living wilderness of southern Sri Lanka.',
      si: 'දකුණු ශ්‍රී ලංකාවේ පූජනීය උරුමය, ශ්‍රද්ධාව, මැණික් ගඟ සහ වනජීවී සම්පත වෙනුවෙන් නිර්මාණය කළ ඩිජිටල් අත්දැකීම.',
    },
    quickNav: { en: 'Quick Navigation', si: 'ක්ෂණික පිවිසුම' },
    sacredCol: { en: 'Sacred Destinations', si: 'පූජනීය ගමනාන්ත' },
    heritageCol: { en: 'Heritage & Nature', si: 'උරුමය සහ සොබාදහම' },
    languageLabel: { en: 'Language', si: 'භාෂාව' },
    credit: 'DESIGNED & DEVELOPED BY RIXORA STUDIO',
  },
};

export const SACRED_PLACES: SacredPlace[] = [
  {
    id: 'ruhunu-maha-devalaya',
    order: '01',
    category: 'shrines',
    name: { en: 'Ruhunu Maha Kataragama Devalaya', si: 'රුහුණු මහා කතරගම දේවාලය' },
    shortLabel: { en: 'Maha Devalaya Complex', si: 'මහා දේවාල සංකීර්ණය' },
    subtitle: {
      en: 'The venerated multi-faith sanctuary of Kataragama Deviyo',
      si: 'කතරගම දෙවියන් වෙනුවෙන් කැප වූ ප්‍රධාන පූජනීය මණ්ඩපය',
    },
    description: {
      en: 'Dedicated to Skanda-Murukan—revered by Hindus as Lord Murugan, by Buddhists as a guardian deity of the Dhamma, and by the indigenous Vedda people as Kande Yaka—this modest, timeless shrine complex draws pilgrims from across the island. Daily rituals inside the sanctum are conducted by hereditary Sinhala priests known as Kapuralas.',
      si: 'හින්දු බැතිමතුන් මුරුගන් දෙවියන් ලෙසත්, බෞද්ධයන් ශාසනාරක්ෂක දෙවියෙකු ලෙසත්, ආදිවාසී වැදි ජනතාව කන්දේ යකා ලෙසත් වන්දනාමාන කරන ස්කන්ධ කුමාර දෙවියන් වෙනුවෙන් පිදෙන මෙම පුදබිමේ දෛනික පූජා කටයුතු පාරම්පරික සිංහල කපුරාළ පරම්පරාව විසින් සිදු කරනු ලැබේ.',
    },
    heritageNote: {
      en: 'Seven painted cloth curtains (Kadathira) veil the inner sanctum, which enshrines a sacred mystic plate (Yantra) rather than an anthropomorphic statue.',
      si: 'මිනිස් රුවක් වෙනුවට පූජනීය යන්ත්‍රයක් තැන්පත් කර ඇති ඇතුළු ගැබ, පාරම්පරික සිතුවම් කළ කඩතිර හතකින් ආවරණය වී පවතී.',
    },
    traditions: [
      { en: 'Hereditary Kapurala priesthood', si: 'පාරම්පරික කපුරාළ සම්ප්‍රදාය' },
      { en: 'Daily oil-lamp & pooja offerings', si: 'දෛනික තේවා සහ පූජා චාරිත්‍ර' },
      { en: 'Multi-religious pilgrimage harmony', si: 'බහු ආගමික සහජීවන වන්දනාව' },
    ],
    image: IMAGES.devalaya,
    imagePosition: 'center center',
    mapTargetId: 'devalaya',
    coordsLabel: '6.4185° N, 81.3333° E',
  },
  {
    id: 'kiri-vehera',
    order: '02',
    category: 'buddhist',
    name: { en: 'Kiri Vehera', si: 'කිරි වෙහෙර' },
    shortLabel: { en: 'Solosmasthana Stupa', si: 'සොළොස්මස්ථාන දාගැබ' },
    subtitle: {
      en: 'Ancient alabaster Buddhist stupa bathed in golden twilight',
      si: 'සොළොස්මස්ථානවලට අයත් පුරාණ ධවල දාගැබ',
    },
    description: {
      en: 'Standing north of the Maha Devalaya complex, Kiri Vehera is counted among the Solosmasthana—Sri Lanka’s sixteen most sacred Buddhist pilgrimage sites. Buddhist tradition associates the site with the Buddha’s third visit to the island and credits regional ruler King Mahasena with constructing the stupa.',
      si: 'මහා දේවාලයට උතුරින් පිහිටි කිරි වෙහෙර ශ්‍රී ලංකාවේ සොළොස්මස්ථානවලින් එකකි. බුදුරජාණන් වහන්සේගේ තෙවන ලංකාගමනයෙන් පූජනීය වූ මෙම ස්ථානයේ මහාසේන රජු විසින් මෙම දාගැබ ඉදි කරවන ලදැයි බෞද්ධ සම්ප්‍රදාය සඳහන් කරයි.',
    },
    heritageNote: {
      en: 'Historically recorded dimensions place the whitewashed dome near 95 feet tall with a circumference of about 280 feet.',
      si: 'අඩි 95ක් පමණ උසින් සහ අඩි 280ක පමණ වටප්‍රමාණයකින් යුත් මෙම දාගැබ, සැන්දෑ සමයේ සුදු පැහැයෙන් බබළයි.',
    },
    traditions: [
      { en: 'Solosmasthana pilgrimage site', si: 'සොළොස්මස්ථාන වන්දනා ස්ථානය' },
      { en: 'White lotus & clay-lamp offerings', si: 'නෙළුම් මල් සහ මැටි පහන් පූජා' },
      { en: 'Evening pirit & serene pradakshina', si: 'සැන්දෑ පිරිත් සහ දාගැබ් වන්දනාව' },
    ],
    image: IMAGES.kiriVehera,
    imagePosition: 'center center',
    mapTargetId: 'kiri-vehera',
    coordsLabel: '6.4240° N, 81.3324° E',
  },
  {
    id: 'sella-kataragama',
    order: '03',
    category: 'shrines',
    name: { en: 'Sella Kataragama', si: 'සෙල්ල කතරගම' },
    shortLabel: { en: 'Forest Shrine Village', si: 'වනගත පුදබිම් ගම්මානය' },
    subtitle: {
      en: 'A quiet riverside temple enclave revered for Lord Ganesha',
      si: 'ගණ දෙවියන් වෙනුවෙන් පිදෙන නිසංසල ගංගාබඩ පුදබිම',
    },
    description: {
      en: 'Resting along a tranquil bend of the Menik Ganga north of the main town, Sella Kataragama is closely tied to the sacred legends of Kataragama and is especially revered for its shrine to Lord Ganesha (Gana Deviyo). Pilgrims traditionally pause here to seek blessings before entering the main sanctuaries.',
      si: 'මැණික් ගඟ අසබඩ නිහඬ වනපෙතක් අසල පිහිටි සෙල්ල කතරගම, කතරගම ජනප්‍රවාද සමඟ තදින් බැඳී පවතින අතර ගණ දෙවියන්ගේ ආශිර්වාදය ලබා ගැනීමට බැතිමතුන් පැමිණෙන සුවිශේෂී පුදබිමකි.',
    },
    heritageNote: {
      en: 'Surrounded by woodland paths and cool river water, Sella Kataragama preserves the serene, unhurried rhythm of ancient pilgrimage.',
      si: 'වනාන්තර මාවත් සහ සිසිල් ගං දියෙන් වටවූ සෙල්ල කතරගම පැරණි වන්දනා සංස්කෘතියේ නිසංසල බව අදටත් රැක ගෙන සිටී.',
    },
    traditions: [
      { en: 'Ganesha blessings & vows', si: 'ගණ දෙවි ආශිර්වාද පූජාවන්' },
      { en: 'Traditional forest-edge shrines', si: 'වන අද්දර පාරම්පරික දේවාල' },
      { en: 'Quiet riverside ritual pauses', si: 'ගං ඉවුරේ නිහඬ වතාවත්' },
    ],
    artVariant: 'sella',
    mapTargetId: 'sella-kataragama',
    coordsLabel: '6.4874° N, 81.3042° E',
  },
  {
    id: 'maha-devalaya',
    order: '04',
    category: 'shrines',
    name: { en: 'Maha Devalaya', si: 'මහා දේවාලය' },
    shortLabel: { en: 'Inner Sanctum & Rituals', si: 'ඇතුළු ගැබ සහ තේවාව' },
    subtitle: {
      en: 'Ceremonial heart of the Esala Perahera processions',
      si: 'ඇසළ පෙරහැරේ සහ රාත්‍රී තේවාවන්හි කේන්ද්‍රීය පූජා භූමිය',
    },
    description: {
      en: 'The Maha Devalaya precinct anchors the ceremonial calendar of Kataragama. During the annual Esala Maha Perahera, adorned tuskers, drummers, torchbearers, and devotees gather along its sandy avenue as sacred emblems are carried in twilight procession.',
      si: 'මහා දේවාල මළුව කතරගම වාර්ෂික පූජා දින දර්ශනයේ හදවතයි. වාර්ෂික ඇසළ මහා පෙරහැර සමයේදී අලංකාර ඇතුන්, බෙර වාදකයින්, පන්දම් දරන්නන් සහ බැතිමතුන් රැස්වන පූජනීය මාවත මෙයයි.',
    },
    heritageNote: {
      en: 'Devalaya architecture favors understated whitewashed walls and low terracotta-tiled timber roofs over monumental carved towers.',
      si: 'විශාල ගල් කැටයම් කුළුණු වෙනුවට සරල සුදු බිත්ති සහ උළු සෙවිලි කළ දැව වහලවල් මෙහි ගෘහ නිර්මාණ ශිල්පයේ සුවිශේෂී ලක්ෂණයයි.',
    },
    traditions: [
      { en: 'Nightly torchlit perahera departures', si: 'රාත්‍රී පන්දම් එළියේ පෙරහැර ගමන' },
      { en: 'Ceremonial drumming & conch calls', si: 'හේවිසි හඬ සහ හක් ගෙඩි නාදය' },
      { en: 'Vow offerings & fruit trays', si: 'භාර හාර සහ පූජා වට්ටි' },
    ],
    image: IMAGES.esalaPerahera,
    imagePosition: 'center center',
    mapTargetId: 'devalaya',
    coordsLabel: '6.4185° N, 81.3333° E',
  },
  {
    id: 'ashtapala-bodhiya',
    order: '05',
    category: 'buddhist',
    name: { en: 'Ashtapala Bodhiya', si: 'අෂ්ටඵල බෝධිය' },
    shortLabel: { en: 'Historic Sacred Bodhi Tree', si: 'ඓතිහාසික බෝධීන් වහන්සේ' },
    subtitle: {
      en: 'One of the original eight saplings of the Jaya Sri Maha Bodhi',
      si: 'ජය ශ්‍රී මහා බෝධියෙන් හටගත් මුල් අංකුර අටෙන් එකකි',
    },
    description: {
      en: 'Directly behind the main Ruhunu Maha Kataragama Devalaya spreads the ancient canopy of the Ashtapala Bodhiya. According to Sri Lankan chronicles, it is one of the first eight saplings propagated from the sacred Jaya Sri Maha Bodhi in Anuradhapura during the reign of King Devanampiyatissa.',
      si: 'රුහුණු මහා කතරගම දේවාලයට පිටුපසින් වැඩ සිටින අෂ්ටඵල බෝධීන් වහන්සේ, දේවානම්පියතිස්ස රජ සමයේ අනුරාධපුර ජය ශ්‍රී මහා බෝධියෙන් හටගත් ප්‍රථම අංකුර අටෙන් එකක් ලෙස ශ්‍රී ලංකාවේ වංශකථාවල සඳහන් වේ.',
    },
    heritageNote: {
      en: 'Planted during the 3rd century BCE, it stands among the oldest historically documented sacred trees still venerated today.',
      si: 'ක්‍රි.පූ. 3 වන සියවසේදී රෝපණය කරන ලද මෙම බෝධීන් වහන්සේ ලොව පැරණිතම ලේඛනගත පූජනීය වෘක්ෂ අතරට එක්වෙයි.',
    },
    traditions: [
      { en: 'Bodhi pooja & water offerings', si: 'බෝධි පූජා සහ පැන් පූජාව' },
      { en: 'Quiet meditation beneath ancient boughs', si: 'පැරණි බෝ සෙවණේ භාවනාව' },
      { en: 'Historic Anuradhapura lineage', si: 'අනුරාධපුර ජය ශ්‍රී මහා බෝධි උරුමය' },
    ],
    artVariant: 'bodhiya',
    mapTargetId: 'ashtapala-bodhiya',
    coordsLabel: '6.4186° N, 81.3330° E',
  },
  {
    id: 'menik-ganga',
    order: '06',
    category: 'nature',
    name: { en: 'Menik Ganga', si: 'මැණික් ගඟ' },
    shortLabel: { en: 'River of Gems', si: 'පූජනීය මැණික් නදිය' },
    subtitle: {
      en: 'The sacred river of purification flowing toward Yala',
      si: 'යාල වනපෙත ඔස්සේ ගලා බසින පවිත්‍ර ජල දහරාව',
    },
    description: {
      en: 'Originating in the highlands of Namunukula and flowing roughly 114 kilometers toward the southeastern coast through Yala National Park, the Menik Ganga embraces Kataragama’s western edge. Pilgrims traditionally bathe in its shallow waters beneath overarching kumbuk trees before entering the sacred precinct.',
      si: 'නමුණුකුල කඳුකරයෙන් ආරම්භ වී කිලෝමීටර් 114ක් පමණ දුරක් යාල වනෝද්‍යානය ඔස්සේ ගලා බසින මැණික් ගඟ, කතරගම පුදබිමේ බටහිර මායිම ස්පර්ශ කරයි. පුදබිමට ඇතුළු වීමට පෙර කුඹුක් ගස් සෙවණේ මෙහි පවිත්‍ර දියෙන් ස්නානය කිරීම සම්ප්‍රදායකි.',
    },
    heritageNote: {
      en: 'Its cool sandy banks host both quiet sunrise ablutions and the ceremonial water-cutting rite concluding the annual Esala festival.',
      si: 'වාර්ෂික ඇසළ මහා පෙරහැර අවසන් කරන දිය කැපීමේ චාරිත්‍රයද සිදු කෙරෙන්නේ මෙම පූජනීය ගං දිය මතය.',
    },
    traditions: [
      { en: 'Purification bathing before worship', si: 'වන්දනාවට පෙර දිය නෑම' },
      { en: 'Annual water-cutting ceremony', si: 'වාර්ෂික දිය කැපීමේ මංගල්‍යය' },
      { en: 'Kumbuk & banyan riverine shade', si: 'කුඹුක් සහ නුග සෙවණ' },
    ],
    image: IMAGES.menikGanga,
    imagePosition: 'center center',
    mapTargetId: 'menik-ganga',
    coordsLabel: '6.4232° N, 81.3254° E',
  },
  {
    id: 'kataragama-sacred-city',
    order: '07',
    category: 'nature',
    name: { en: 'Kataragama Sacred City', si: 'කතරගම පූජනීය නගරය' },
    shortLabel: { en: 'Ancient Pilgrimage Town', si: 'පුරාණ වන්දනා නගරය' },
    subtitle: {
      en: 'Where sandy avenues unite shrines, stupas, mosques, and forest',
      si: 'විහාර, දේවාල, පල්ලි සහ වනපෙත එක්වන සුවිශේෂී පුදබිම',
    },
    description: {
      en: 'Protected as a serene sacred precinct in the Monaragala District, Kataragama unites Buddhist stupas, Hindu kovils, Muslim shrines, and the main Devalaya within walking distance. At twilight, thousands of coconut-oil lamps trace the sandstone paths as incense drifts into the warm southern air.',
      si: 'මොණරාගල දිස්ත්‍රික්කයේ සුවිශේෂී පූජනීය කලාපයක් ලෙස සුරක්ෂිත කතරගම නගරය තුළ බෞද්ධ දාගැබ්, හින්දු කෝවිල්, මුස්ලිම් පල්ලි සහ මහා දේවාලය එකිනෙකට යාබදව පිහිටා ඇත.',
    },
    heritageNote: {
      en: 'Known as Kajjaragama in the ancient Mahavamsa, regional dignitaries traveled from here to Anuradhapura in the 3rd century BCE to honor the arrival of the sacred Bodhi sapling.',
      si: 'මහාවංශයේ කජ්ජරගාම ලෙස හඳුන්වන මෙම නගරයේ ප්‍රභූන් ක්‍රි.පූ. 3 වන සියවසේදී ශ්‍රී මහා බෝධි ආගමනය වෙනුවෙන් අනුරාධපුරයට සහභාගී වූ බව සඳහන් වේ.',
    },
    traditions: [
      { en: 'Twilight oil-lamp illumination', si: 'සැන්දෑ පහන් ආලෝක පූජාව' },
      { en: 'Shared interfaith sanctuary', si: 'සාමකාමී බහු ආගමික පරිසරය' },
      { en: 'Historic southern dry-zone hub', si: 'පුරාණ රුහුණු රාජධානියේ උරුමය' },
    ],
    image: IMAGES.hero,
    imagePosition: 'center center',
    mapTargetId: 'devalaya',
    coordsLabel: '6.4185° N, 81.3333° E',
  },
];

export const HISTORY_CHAPTERS: HistoryChapter[] = [
  {
    id: 'ancient-roots',
    index: '01',
    kicker: { en: 'Mahavamsa Heritage', si: 'මහාවංශ උරුමය' },
    title: { en: 'From Ancient Kajjaragama to the Kingdom of Ruhuna', si: 'පුරාණ කජ්ජරගාමයේ සිට රුහුණු රාජධානිය දක්වා' },
    body: {
      en: 'Historical records in Sri Lanka’s ancient Pali chronicle, the Mahavamsa, identify this settlement as Kajjaragama. During the 3rd century BCE, nobles from Kataragama attended the veneration of the Jaya Sri Maha Bodhi sapling in Anuradhapura. Across subsequent centuries, the forested basin formed part of the historic Rohana (Ruhuna) kingdom, offering shelter and spiritual strength to rulers and pilgrims alike.',
      si: 'ශ්‍රී ලංකාවේ පුරාණ පාලි වංශකථාව වන මහාවංශය මෙම පින්බිම කජ්ජරගාම ලෙස හඳුන්වයි. ක්‍රි.පූ. 3 වන සියවසේදී ජය ශ්‍රී මහා බෝධි ශාඛාව පිළිගැනීමේ උළෙලට කතරගම ප්‍රභූන් සහභාගී වූ බව සඳහන් වේ. පසුකාලීනව ඓතිහාසික රුහුණු රාජධානියේ වැදගත් කේන්ද්‍රයක් ලෙසද මෙම ප්‍රදේශය පැවතුණි.',
    },
    highlight: {
      en: 'Preserved continuously as a living sacred precinct rather than a silent ruin.',
      si: 'නටබුන් වූ නගරයක් නොව, අදටත් සජීවීව පවතින අඛණ්ඩ පූජනීය උරුමයකි.',
    },
    image: IMAGES.hero,
    imageAlt: { en: 'Pilgrims walking with oil lamps toward Kiri Vehera at dusk', si: 'සැන්දෑ සමයේ පහන් දල්වමින් කිරි වෙහෙර දෙසට ගමන් කරන බැතිමතුන්' },
  },
  {
    id: 'multi-faith',
    index: '02',
    kicker: { en: 'Living Pluralism', si: 'සහජීවනයේ උරුමය' },
    title: { en: 'Four Traditions, One Sacred Ground', si: 'සම්ප්‍රදායන් හතරක්, එකම පූජනීය භූමියක්' },
    body: {
      en: 'Few pilgrimage towns in the world mirror the shared reverence of Kataragama. Buddhists honor Kiri Vehera and the Ashtapala Bodhiya; Hindus celebrate Lord Murugan through ecstatic kavadi vows; the indigenous Vedda community preserves ancient bonds to Kande Yaka; and Muslim devotees visit nearby shrines rooted in centuries of regional history.',
      si: 'කතරගමට සමකළ හැකි බහු ආගමික පුදබිම් ලොව ඇත්තේ ඉතා ස්වල්පයකි. බෞද්ධයන් කිරි වෙහෙර සහ අෂ්ටඵල බෝධියට වන්දනා කරන අතර, හින්දු බැතිමතුන් මුරුගන් දෙවියන්ට කාවඩි පූජා පවත්වයි. ආදිවාසී වැදි ජනතාව කන්දේ යකා පුදන අතර, මුස්ලිම් බැතිමතුන්ද සියවස් ගණනක් පැරණි ගෞරවයෙන් මෙහි පැමිණේ.',
    },
    highlight: {
      en: 'Sacred hospitality and quiet respect guide every evening ritual along the temple avenues.',
      si: 'සෑම සැන්දෑ පූජාවකම පදනම වන්නේ අන්‍යෝන්‍ය ගෞරවය සහ සාමකාමී සහජීවනයයි.',
    },
    image: IMAGES.devalaya,
    imageAlt: { en: 'Oil lamps illuminated in a Sri Lankan temple courtyard at twilight', si: 'රාත්‍රී කාලයේ පහන් දැල්වෙන ශ්‍රී ලාංකික දේවාල මළුව' },
  },
  {
    id: 'esala-tradition',
    index: '03',
    kicker: { en: 'Cultural Pageantry', si: 'සංස්කෘතික මහා මංගල්‍යය' },
    title: { en: 'The Esala Perahera & Ritual Fire-Walking', si: 'ඇසළ පෙරහැර සහ ගිනි පෑගීමේ චාරිත්‍රය' },
    body: {
      en: 'Held annually during July and August, the Kataragama Esala Maha Perahera transforms the quiet town into a river of torchlight, rhythm, and color. Ceremonially caparisoned tuskers lead traditional drummers, whip-crackers, low-country and Kandyan dancers, and kavadi devotees. The festival is renowned for its solemn fire-walking vow across glowing embers near the Menik Ganga and concludes with the sacred water-cutting rite.',
      si: 'සෑම වසරකම ජූලි සහ අගෝස්තු මාසවලදී පැවැත්වෙන කතරගම ඇසළ මහා පෙරහැර, නිහඬ නගරය පන්දම් එළියෙන් සහ බෙර නාදයෙන් අලෝකමත් කරයි. අලංකාර ඇතුන්, උඩරට හා පහතරට නර්තන ශිල්පීන්, කාවඩි නැටුම් සහ ගිනි පෑගීමේ චාරිත්‍ර මෙහි සුවිශේෂී අංග වන අතර දිය කැපීමේ මංගල්‍යයෙන් උළෙල නිමාවට පත්වේ.',
    },
    highlight: {
      en: 'Rooted in vow fulfillment, endurance, gratitude, and centuries-old Kapurala protocols.',
      si: 'භාර හාර ඔප්පු කිරීම, ඉවසීම, කෘතවේදීත්වය සහ පැරණි කපුරාළ චාරිත්‍ර මත මෙම පෙරහැර රඳා පවතී.',
    },
    image: IMAGES.esalaPerahera,
    imageAlt: { en: 'Adorned elephant and traditional drummers during the torchlit Esala Perahera', si: 'ඇසළ පෙරහැරේ පන්දම් එළිය මැද ගමන් කරන සරසන ලද ඇතා සහ බෙර වාදකයින්' },
  },
];

export const WILDLIFE_ITEMS: WildlifeItem[] = [
  {
    id: 'elephants',
    name: { en: 'Sri Lankan Elephants', si: 'ශ්‍රී ලංකා අලි ඇතුන්' },
    habitat: { en: 'Yala lagoons & forest corridors', si: 'යාල වැව් පිටි සහ වන මාවත්' },
    description: {
      en: 'Herds of wild Asian elephants move gracefully along the dry-zone tanks and dusty tracks bordering Yala National Park at dawn and dusk.',
      si: 'අරුණෝදයේ සහ සැන්දෑවේ යාල ජාතික වනෝද්‍යානයේ වැව් පිටි සහ වන මං ඔස්සේ වන අලි රංචු නිදහසේ සැරිසරනු දැකිය හැක.',
    },
    iconKey: 'elephant',
  },
  {
    id: 'peacocks',
    name: { en: 'Indian Peafowl', si: 'මොනරුන්' },
    habitat: { en: 'Open grasslands & temple margins', si: 'තණබිම් සහ වන අද්දර ප්‍රදේශ' },
    description: {
      en: 'Revered across Kataragama’s cultural imagery as the sacred vahana of Lord Murugan, vibrant peacocks flourish across the sunlit meadows near the park.',
      si: 'කතරගම දෙවියන්ගේ වාහනය ලෙස සංස්කෘතික ගෞරවයට පාත්‍ර වූ මොනරුන්, හිරු එළිය වැටෙන තණබිම්වල බහුලව දැකිය හැක.',
    },
    iconKey: 'peacock',
  },
  {
    id: 'deer',
    name: { en: 'Sri Lankan Spotted Deer', si: 'තිත් මුවන්' },
    habitat: { en: 'Shaded scrubland & glades', si: 'වියළි කලාපීය වනපෙත් සහ එළිමහන් බිම්' },
    description: {
      en: 'Alert herds of spotted deer graze quietly beneath thorny dry-zone trees, forming a serene signature of the southern wilderness.',
      si: 'වියළි කලාපීය තුරු සෙවණ යට නිහඬව තණ උලා කන තිත් මුව රංචු දකුණු වනපෙතේ සෞන්දර්යය වැඩි කරයි.',
    },
    iconKey: 'deer',
  },
  {
    id: 'birds',
    name: { en: 'Endemic & Migratory Birds', si: 'ආවේණික සහ සංක්‍රමණික පක්ෂීන්' },
    habitat: { en: 'Wetland tanks & river canopy', si: 'වැව් ආශ්‍රිත තෙත්බිම් සහ ගං ඉවුරු' },
    description: {
      en: 'Painted storks, bee-eaters, eagles, and Sri Lankan junglefowl bring constant movement and morning song across the coastal lagoons and forest edges.',
      si: 'ලතුවැකියන්, බිඟුහරයන්, රාජාලියන් සහ වළිකුකුළන්ගේ නාදයෙන් වනෝද්‍යානයේ උදෑසන සජීවී වෙයි.',
    },
    iconKey: 'bird',
  },
  {
    id: 'forest',
    name: { en: 'Dry-Zone Forest & Outcrops', si: 'වියළි කලාපීය වනාන්තර සහ ගල්තලා' },
    habitat: { en: 'Monaragala & Yala reserve', si: 'මොණරාගල සහ යාල රක්ෂිතය' },
    description: {
      en: 'Ancient granite inselbergs rise above palu, weera, and thorny monsoon scrubland, framing vast golden sunsets over southeastern Sri Lanka.',
      si: 'පලු, වීර සහ වියළි කලාපීය තුරුලතා මැදින් නැගී සිටින පුරාණ ගල්තලා සැන්දෑ සූර්යාලෝකයේදී විශ්මයජනක දසුන් මවයි.',
    },
    iconKey: 'forest',
  },
  {
    id: 'river',
    name: { en: 'Menik Ganga Riverine Corridor', si: 'මැණික් ගංගා පරිසර පද්ධතිය' },
    habitat: { en: 'Kataragama to Yala coastline', si: 'කතරගම සිට යාල මුහුදු තීරය දක්වා' },
    description: {
      en: 'Towering kumbuk trees shade cool crystalline currents, sustaining both wildlife corridors and centuries of pilgrim ablution traditions.',
      si: 'උසට වැඩුණු කුඹුක් ගස්වලින් සෙවණ වූ සිසිල් ගං දිය වනජීවීන්ට මෙන්ම බැතිමතුන්ටද ජීවය සපයයි.',
    },
    iconKey: 'river',
  },
];

export const GALLERY_ROW_ONE: GalleryPhoto[] = [
  {
    id: 'g1',
    src: IMAGES.hero,
    alt: { en: 'Twilight procession along oil-lit avenue toward Kiri Vehera', si: 'පහන් එළියෙන් දිදුලන මාවතේ කිරි වෙහෙර වෙත ගමන් කරන බැතිමතුන්' },
    title: { en: 'Evening Devotion', si: 'සැන්දෑ භක්තිය' },
    caption: { en: 'Hundreds of clay oil lamps illuminate pilgrims heading toward the white dome at dusk.', si: 'සැන්දෑ සමයේ මැටි පහන් සිය ගණනක් මැදින් කිරි වෙහෙර දෙසට ගමන් කරන බැතිමතුන්.' },
    location: { en: 'Kataragama Sacred City', si: 'කතරගම පූජනීය නගරය' },
  },
  {
    id: 'g2',
    src: IMAGES.kiriVehera,
    alt: { en: 'Kiri Vehera dome glowing warm gold beneath dusk clouds', si: 'සැන්දෑ වලාකුළු යට රන්වන් පැහැයෙන් දිදුලන කිරි වෙහෙර' },
    title: { en: 'Kiri Vehera at Golden Hour', si: 'ස්වර්ණමය සැන්දෑවේ කිරි වෙහෙර' },
    caption: { en: 'White lotus offerings resting upon the granite altar before the Solosmasthana stupa.', si: 'සොළොස්මස්ථාන දාගැබ ඉදිරිපිට ගල් ආසනය මත තැබූ නෙළුම් මල් පූජා.' },
    location: { en: 'Kiri Vehera', si: 'කිරි වෙහෙර' },
  },
  {
    id: 'g3',
    src: IMAGES.devalaya,
    alt: { en: 'Brass oil lamps burning beside the carved timber devalaya pavilion', si: 'කැටයම් කළ දැව මණ්ඩපය අසල දැල්වෙන පිත්තල පහන්' },
    title: { en: 'Sanctum Lamp Rituals', si: 'පහන් ආලෝක තේවාව' },
    caption: { en: 'Fragrant incense drifts through crimson drapery and brass standing lamps inside the courtyard.', si: 'සුවඳ දුම්, රතු පට තිර සහ පිත්තල පහන් අතරින් පැතිරෙන ශාන්තිය.' },
    location: { en: 'Ruhunu Maha Devalaya', si: 'රුහුණු මහා දේවාලය' },
  },
  {
    id: 'g4',
    src: IMAGES.menikGanga,
    alt: { en: 'Morning mist rising off Menik Ganga beneath kumbuk trees', si: 'කුඹුක් ගස් යට මැණික් ගඟ මත පාවෙන උදෑසන මීදුම' },
    title: { en: 'First Light on Menik Ganga', si: 'මැණික් ගඟේ අරුණෝදය' },
    caption: { en: 'Clear water glides gently over granite boulders where pilgrims gather at sunrise.', si: 'හිරු නැගෙන හිමිදිරියේ ගල්තලා අතරින් නිසංසලව ගලා බසින පවිත්‍ර ගං දිය.' },
    location: { en: 'Menik Ganga', si: 'මැණික් ගඟ' },
  },
  {
    id: 'g5',
    src: IMAGES.esalaPerahera,
    alt: { en: 'Torchlit tusker elephant in the Kataragama Esala Perahera', si: 'කතරගම ඇසළ පෙරහැරේ පන්දම් එළිය මැද ගමන් කරන ඇතා' },
    title: { en: 'Esala Perahera Splendor', si: 'ඇසළ පෙරහැර අසිරිය' },
    caption: { en: 'Sparks from copra torches dance beside ornate crimson vestments and rhythmic drumming.', si: 'පන්දම් දැල්වෙන රාත්‍රියේ බෙර හඬ සමඟ ගමන් කරන මංගල හස්තිරාජයා.' },
    location: { en: 'Maha Devalaya Avenue', si: 'මහා දේවාල මාවත' },
  },
];

export const GALLERY_ROW_TWO: GalleryPhoto[] = [
  {
    id: 'g6',
    src: IMAGES.yalaWildlife,
    alt: { en: 'Elephants and peacock beside a reflective lagoon in Yala National Park', si: 'යාල ජාතික වනෝද්‍යානයේ වැව අසල වන අලින් සහ මොනරා' },
    title: { en: 'Yala Golden Horizon', si: 'යාල සැන්දෑ අහස' },
    caption: { en: 'A wild elephant herd crosses beside a calm lagoon as a peacock rests in the amber grass.', si: 'නිසංසල වැව් තීරය අසලින් ගමන් කරන අලි රංචුව සහ මොනරා.' },
    location: { en: 'Yala National Park', si: 'යාල ජාතික වනෝද්‍යානය' },
  },
  {
    id: 'g7',
    src: IMAGES.menikGanga,
    alt: { en: 'Close detail of sunlight filtering through overhanging kumbuk canopy', si: 'කුඹුක් අතු අතරින් ගලා එන උදෑසන හිරු රැස්' },
    title: { en: 'Emerald Canopy', si: 'හරිත වියන' },
    caption: { en: 'Deep forest green arches shelter the sandy river crossings of Kataragama.', si: 'කතරගම ගංගා තීරයට සිසිලස ගෙන එන පුරාණ කුඹුක් වියන.' },
    location: { en: 'Riverine Forest', si: 'ගංගාබඩ වනපෙත' },
    objectPosition: 'left top',
  },
  {
    id: 'g8',
    src: IMAGES.kiriVehera,
    alt: { en: 'Offering altar glowing with clay oil lamps at Kiri Vehera', si: 'කිරි වෙහෙර මළුවේ දැල්වෙන මැටි පහන්' },
    title: { en: 'Altar of Light', si: 'ආලෝක පූජාව' },
    caption: { en: 'Quiet devotion takes shape in hundreds of small flames offered across ancient stone.', si: 'පුරාණ ගල්තලා මත දැල්වෙන කුඩා පහන් සිළු මැද පැවැත්වෙන නිහඬ වන්දනාව.' },
    location: { en: 'Kiri Vehera Terrace', si: 'කිරි වෙහෙර මළුව' },
    objectPosition: 'left bottom',
  },
  {
    id: 'g9',
    src: IMAGES.devalaya,
    alt: { en: 'Evening shrine drapery and incense smoke', si: 'සැන්දෑ දේවාල තිර සහ සුවඳ දුම්' },
    title: { en: 'Timeless Timber Craft', si: 'පාරම්පරික දැව කැටයම්' },
    caption: { en: 'Crimson and gold ceremonial textiles frame ancient carved columns in warm lamplight.', si: 'පහන් එළියෙන් හැඩවෙන රතු රන්වන් තිර සහ කැටයම් කුළුණු.' },
    location: { en: 'Devalaya Courtyard', si: 'දේවාල මළුව' },
    objectPosition: 'right center',
  },
  {
    id: 'g10',
    src: IMAGES.hero,
    alt: { en: 'Distant white stupa silhouette framed by ancient trees', si: 'පුරාණ වෘක්ෂ අතරින් පෙනෙන ධවල දාගැබ' },
    title: { en: 'Sacred Twilight Sky', si: 'පූජනීය සැන්දෑ අහස' },
    caption: { en: 'Sunset orange merges into midnight blue above Kataragama’s glowing sanctuary.', si: 'කතරගම පුදබිමට ඉහළින් නිල්වන් අහසේ මුසු වන සැන්දෑ වර්ණ.' },
    location: { en: 'Sacred Precinct', si: 'පූජනීය කලාපය' },
    objectPosition: 'right top',
  },
];

// Real verified geographic coordinates gathered via search
export const MAP_DESTINATIONS: MapDestination[] = [
  {
    id: 'devalaya',
    lat: 6.4185,
    lng: 81.3333,
    category: 'shrine',
    name: { en: 'Ruhunu Maha Kataragama Devalaya', si: 'රුහුණු මහා කතරගම දේවාලය' },
    subtitle: { en: 'Main Sacred Shrine Complex', si: 'ප්‍රධාන පූජනීය දේවාල සංකීර්ණය' },
    description: {
      en: 'Central pilgrimage sanctuary dedicated to Skanda-Murukan, attended by hereditary Kapurala priests and revered across diverse faiths.',
      si: 'පාරම්පරික කපුරාළවරුන් විසින් පූජා පවත්වනු ලබන, බහු ආගමික ගෞරවයට පාත්‍ර වූ ප්‍රධාන දේවාල සංකීර්ණය.',
    },
    image: IMAGES.devalaya,
  },
  {
    id: 'kiri-vehera',
    lat: 6.4240,
    lng: 81.3324,
    category: 'buddhist',
    name: { en: 'Kiri Vehera', si: 'කිරි වෙහෙර' },
    subtitle: { en: 'Solosmasthana Buddhist Stupa', si: 'සොළොස්මස්ථාන බෞද්ධ දාගැබ' },
    description: {
      en: 'Iconic white stupa roughly 800 meters north of the Devalaya complex, venerated as one of Sri Lanka’s sixteen most sacred Buddhist sites.',
      si: 'දේවාල සංකීර්ණයට උතුරින් පිහිටි සොළොස්මස්ථානවලින් එකක් වන ඓතිහාසික ධවල දාගැබ.',
    },
    image: IMAGES.kiriVehera,
  },
  {
    id: 'ashtapala-bodhiya',
    lat: 6.41858,
    lng: 81.33303,
    category: 'buddhist',
    name: { en: 'Ashtapala Bodhiya', si: 'අෂ්ටඵල බෝධිය' },
    subtitle: { en: 'Historic Sacred Bodhi Tree', si: 'ඓතිහාසික පූජනීය බෝධිය' },
    description: {
      en: 'Directly behind the Maha Devalaya—one of the original eight saplings propagated from Anuradhapura’s Jaya Sri Maha Bodhi.',
      si: 'මහා දේවාලය පිටුපස පිහිටි අනුරාධපුර ජය ශ්‍රී මහා බෝධියෙන් හටගත් මුල් අංකුර අටෙන් එකකි.',
    },
    artVariant: 'bodhiya',
  },
  {
    id: 'sella-kataragama',
    lat: 6.4874,
    lng: 81.3042,
    category: 'shrine',
    name: { en: 'Sella Kataragama', si: 'සෙල්ල කතරගම' },
    subtitle: { en: 'Riverside Temple Village', si: 'ගංගාබඩ නිසංසල පුදබිම' },
    description: {
      en: 'Tranquil pilgrimage settlement north along the Menik Ganga, closely associated with Lord Ganesha blessings and ancient folklore.',
      si: 'මැණික් ගඟ අසබඩ උතුරු දෙසින් පිහිටි ගණ දෙවි ආශිර්වාදය ලබන නිසංසල පුදබිම් ගම්මානය.',
    },
    artVariant: 'sella',
  },
  {
    id: 'menik-ganga',
    lat: 6.42324,
    lng: 81.32543,
    category: 'river',
    name: { en: 'Menik Ganga', si: 'මැණික් ගඟ' },
    subtitle: { en: 'Sacred River & Bathing Ghat', si: 'පූජනීය ගංගාව සහ තොටුපළ' },
    description: {
      en: 'Traditional crossing and ritual bathing area along the 114 km river flowing from the highlands through Kataragama toward Yala.',
      si: 'වන්දනාකරුවන් පවිත්‍ර දිය නා පුදබිමට පිවිසෙන පූජනීය මැණික් ගං තොටුපළ.',
    },
    image: IMAGES.menikGanga,
  },
  {
    id: 'yala-national-park',
    lat: 6.5500,
    lng: 81.5000,
    category: 'wildlife',
    name: { en: 'Yala National Park', si: 'යාල ජාතික වනෝද්‍යානය' },
    subtitle: { en: 'Southeastern Wildlife Sanctuary', si: 'දකුණුදිග වනජීවී රක්ෂිතය' },
    description: {
      en: 'Expansive dry-zone national park bordering Kataragama, celebrated for wild elephants, peacocks, spotted deer, lagoons, and granite outcrops.',
      si: 'වන අලින්, මොනරුන්, තිත් මුවන් සහ ස්වභාවික වැව්වලින් සමන්විත කතරගමට යාබද ප්‍රකට ජාතික වනෝද්‍යානය.',
    },
    image: IMAGES.yalaWildlife,
  },
];
