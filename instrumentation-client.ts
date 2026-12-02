import posthog from 'posthog-js';

// PostHog project 410640 (US), shared with the landing page, dashboard, editor and backend.
// A project token is public by design: it can only write events.
const token = process.env.NEXT_PUBLIC_POSTHOG_KEY || 'phc_CF8iQnQPbBLYAQtjcorwRCEvAuCRocW9c6RHj4925iHM';

posthog.init(token, {
  api_host: '/tapestry', // first-party proxy, see next.config.mjs
  ui_host: 'https://us.posthog.com',
  defaults: '2025-05-24', // pageviews on client navigation, pageleave
  person_profiles: 'identified_only',
  // Enabled by default. Opting out: the browser's Do Not Track setting, or the switch on
  // fantaisa.net/privacy, whose cookie covers every *.fantaisa.net site.
  respect_dnt: true,
  opt_out_capturing_persistence_type: 'cookie',
  loaded: (client) => client.register({ app_surface: 'fanta_docs' }),
});
