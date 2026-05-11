type RouteRule = {
  feature: string;
  routes: string[];
  whenAuthed?: string;
  whenUnauthed?: string;
};

const ROUTE_RULES: RouteRule[] = [
  {
    feature: 'landing',
    routes: ['index', 'home'],
    whenAuthed: '/map',
    whenUnauthed: '/login',
  },
  {
    feature: 'auth',
    routes: ['login', 'signup'],
    whenAuthed: '/map',
  },
  {
    feature: 'core',
    routes: ['map', 'profile'],
    whenUnauthed: '/login',
  },
];

const getRouteName = (segments: string[]) => {
  const route = segments.find((segment) => segment && !segment.startsWith('('));
  return route ?? 'index';
};

export const resolveRouteRedirect = (segments: string[], hasSession: boolean) => {
  const routeName = getRouteName(segments);
  const rule = ROUTE_RULES.find((candidate) => candidate.routes.includes(routeName));

  if (!rule) {
    return hasSession ? null : '/login';
  }

  if (hasSession) {
    return rule.whenAuthed ?? null;
  }

  return rule.whenUnauthed ?? null;
};

export const ROUTE_RULES_BY_FEATURE = ROUTE_RULES;
