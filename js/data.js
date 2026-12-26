/**
 * StudentCompass Database Integration & Administrative Synchronization Module
 * Ensures robust data persistence, local storage management, and seamless updates.
 */

var DEFAULT_UNIVERSITIES_DATABASE = (typeof window !== 'undefined' && window.UNIVERSITIES_RAW_DATA)
  ? window.UNIVERSITIES_RAW_DATA
  : (typeof UNIVERSITIES_RAW_DATA !== 'undefined' ? UNIVERSITIES_RAW_DATA : []);

var UNIVERSITIES_DATABASE = DEFAULT_UNIVERSITIES_DATABASE;

try {
  if (typeof localStorage !== 'undefined') {
    const customUnivs = localStorage.getItem('student_compass_univs');
    if (customUnivs) {
      const parsed = JSON.parse(customUnivs);
      // Only accept localStorage override if it is valid and has complete modern schema
      if (Array.isArray(parsed) && parsed.length >= 10 && parsed[0] && parsed[0].minGrant !== undefined && parsed[0].avgContractCost) {
        UNIVERSITIES_DATABASE = parsed;
      } else {
        localStorage.removeItem('student_compass_univs');
      }
    }
  }
} catch (e) {
  console.warn('LocalStorage load error in data.js:', e);
}

var DEFAULT_UNIV_IMAGE_MAP = {
  ozmu: 'assets/univs/ozmu.jpg',
  tatu: 'assets/univs/tatu.jpg',
  tdtu: 'assets/univs/tdtu.png',
  tdyu: 'assets/univs/tdyu.jpg',
  tdiu: 'assets/univs/tdiu.png',
  tmi: 'assets/univs/tmi.svg',
  tta: 'assets/univs/tta.jpg',
  jidu: 'assets/univs/jidu.jpg',
  ozdjtu: 'assets/univs/ozdjtu.jpg',
  tdshu: 'assets/univs/tdshu.jpg',
  tdpu: 'assets/univs/tdpu.jpg',
  taqu: 'assets/univs/taqu.jpg',
  tkti: 'assets/univs/tkti.svg',
  inha: 'assets/univs/inha.jpg',
  wiut: 'assets/univs/wiut.jpg',
  turin: 'assets/univs/turin.jpg',
  cau: 'assets/univs/cau.jpg',
  webster: 'assets/univs/webster.png',
  samdu: 'assets/univs/samdu.jpg',
  samdtu: 'assets/univs/samdtu.svg',
  samdaqi: 'assets/univs/samdaqi.svg',
  fardu: 'assets/univs/fardu.jpg',
  farpi: 'assets/univs/farpi.jpg',
  adu: 'assets/univs/adu.svg',
  adti: 'assets/univs/adti.jpg',
  namdu: 'assets/univs/namdu.png',
  nammqi: 'assets/univs/nammqi.png',
  buxdu: 'assets/univs/buxdu.svg',
  bdti: 'assets/univs/bdti.svg',
  urdu: 'assets/univs/urdu.jpg',
  qardu: 'assets/univs/qardu.jpg',
  terdu: 'assets/univs/terdu.jpg',
  qdu: 'assets/univs/qdu.png'
};

var UNIV_LOGO_CONTAIN_IDS = { tdtu: 1, tdiu: 1, jidu: 1, turin: 1, webster: 1 };

function attachUnivImages(list) {
  if (!Array.isArray(list)) return list;
  list.forEach(function (u) {
    if (u && !u.image && DEFAULT_UNIV_IMAGE_MAP[u.id]) {
      u.image = DEFAULT_UNIV_IMAGE_MAP[u.id];
    }
  });
  return list;
}

attachUnivImages(UNIVERSITIES_DATABASE);

if (typeof window !== 'undefined') {
  window.UNIVERSITIES_DATABASE = UNIVERSITIES_DATABASE;
  window.DEFAULT_UNIVERSITIES_DATABASE = DEFAULT_UNIVERSITIES_DATABASE;
  window.DEFAULT_UNIV_IMAGE_MAP = DEFAULT_UNIV_IMAGE_MAP;

  window.getUnivImageUrl = function (univ) {
    if (!univ) return '';
    return univ.image || DEFAULT_UNIV_IMAGE_MAP[univ.id] || '';
  };

  window.renderUnivThumbHtml = function (univ, boxClass, extraOverlay) {
    var cls = boxClass || 'w-12 h-12 rounded-2xl';
    var overlay = extraOverlay || '';
    var shortName = String((univ && (univ.shortName || univ.name)) || 'OTM')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    var imgUrl = window.getUnivImageUrl(univ);
    var isContain = Boolean(univ && UNIV_LOGO_CONTAIN_IDS[univ.id]);
    var imgFit = isContain ? 'object-contain bg-white/95 p-1' : 'object-cover';

    if (!imgUrl) {
      return '<div class="' + cls + ' bg-brand-card border border-white/10 flex items-center justify-center font-bold text-white text-xs font-mono relative flex-shrink-0">' +
        '<span class="px-1 text-center leading-tight">' + shortName + '</span>' +
        overlay +
      '</div>';
    }

    return '<div class="' + cls + ' bg-brand-card border border-white/15 flex items-center justify-center font-bold text-white text-xs font-mono relative flex-shrink-0 shadow-sm">' +
      '<span class="w-full h-full block overflow-hidden rounded-[inherit]">' +
        '<img src="' + imgUrl + '" alt="' + shortName + '" loading="lazy" decoding="async" class="w-full h-full ' + imgFit + ' transition-transform duration-300 group-hover:scale-105" onerror="this.remove();var fb=this.parentElement.querySelector(\'[data-fb]\');if(fb)fb.style.display=\'flex\';">' +
        '<span data-fb style="display:none" class="w-full h-full items-center justify-center px-1 text-center leading-tight">' + shortName + '</span>' +
      '</span>' +
      overlay +
    '</div>';
  };

  window.saveUniversitiesDatabase = function (newData) {
    attachUnivImages(newData);
    UNIVERSITIES_DATABASE = newData;
    window.UNIVERSITIES_DATABASE = newData;
    try {
      localStorage.setItem('student_compass_univs', JSON.stringify(newData));
    } catch (err) {
      console.error('Failed to save to localStorage:', err);
    }
    window.dispatchEvent(new CustomEvent('student_compass_db_updated', { detail: newData }));
  };

  window.resetUniversitiesDatabase = function () {
    try {
      localStorage.removeItem('student_compass_univs');
    } catch (err) { }
    UNIVERSITIES_DATABASE = attachUnivImages(JSON.parse(JSON.stringify(window.UNIVERSITIES_RAW_DATA || DEFAULT_UNIVERSITIES_DATABASE)));
    window.UNIVERSITIES_DATABASE = UNIVERSITIES_DATABASE;
    window.dispatchEvent(new CustomEvent('student_compass_db_updated', { detail: UNIVERSITIES_DATABASE }));
  };
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { DEFAULT_UNIVERSITIES_DATABASE, UNIVERSITIES_DATABASE };
}
