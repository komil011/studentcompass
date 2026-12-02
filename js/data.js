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

if (typeof window !== 'undefined') {
  window.UNIVERSITIES_DATABASE = UNIVERSITIES_DATABASE;
  window.DEFAULT_UNIVERSITIES_DATABASE = DEFAULT_UNIVERSITIES_DATABASE;

  window.saveUniversitiesDatabase = function (newData) {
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
    UNIVERSITIES_DATABASE = JSON.parse(JSON.stringify(window.UNIVERSITIES_RAW_DATA || DEFAULT_UNIVERSITIES_DATABASE));
    window.UNIVERSITIES_DATABASE = UNIVERSITIES_DATABASE;
    window.dispatchEvent(new CustomEvent('student_compass_db_updated', { detail: UNIVERSITIES_DATABASE }));
  };
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { DEFAULT_UNIVERSITIES_DATABASE, UNIVERSITIES_DATABASE };
}
