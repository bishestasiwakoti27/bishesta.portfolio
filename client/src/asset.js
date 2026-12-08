// The one-file build stores images inside the page; the normal build uses /public paths.
export const asset = path => (window.__ASSETS && window.__ASSETS[path]) || path;
