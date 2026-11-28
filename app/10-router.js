// Hash router for GARIS NUSANTARA.
// The shell loads only this module; each view module is fetched with a
// dynamic import() the first time its route is visited, which keeps the
// first load small. Routes: overview, people, economy, wellbeing,
// provinces, about. Unknown hashes fall back to the overview.

const ROUTE_LOADERS = {
  overview: () => import('./04-views-overview.js'),
  people: () => import('./05-views-people.js'),
  economy: () => import('./06-views-economy.js'),
  wellbeing: () => import('./07-views-wellbeing.js'),
  provinces: () => import('./08-views-provinces.js'),
  about: () => import('./09-views-about.js'),
};

const ROUTE_RENDERERS = {
  overview: (module) => module.renderOverviewView,
  people: (module) => module.renderPeopleView,
  economy: (module) => module.renderEconomyView,
  wellbeing: (module) => module.renderWellbeingView,
  provinces: (module) => module.renderProvincesView,
  about: (module) => module.renderAboutView,
};

const ROUTE_BINDERS = {
  overview: (module) => module.bindOverviewView,
  people: (module) => module.bindPeopleView,
  economy: (module) => module.bindEconomyView,
  provinces: (module) => module.bindProvincesView,
};

function routeFromHash() {
  const raw = window.location.hash.replace(/^#\/?/, '').split('/')[0];
  return Object.prototype.hasOwnProperty.call(ROUTE_LOADERS, raw) ? raw : 'overview';
}

function markActiveNav(route) {
  document.querySelectorAll('.main-nav a[data-route]').forEach((link) => {
    link.classList.toggle('active', link.dataset.route === route);
  });
}

export async function startRouter() {
  const root = document.getElementById('view');
  if (!root) return;
  let latestVisit = 0;
  async function showCurrentRoute() {
    const visit = ++latestVisit;
    const route = routeFromHash();
    markActiveNav(route);
    const module = await ROUTE_LOADERS[route]();
    if (visit !== latestVisit) return;
    root.innerHTML = ROUTE_RENDERERS[route](module)();
    const binder = ROUTE_BINDERS[route] ? ROUTE_BINDERS[route](module) : null;
    if (binder) binder(root);
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', showCurrentRoute);
  await showCurrentRoute();
}

startRouter();
