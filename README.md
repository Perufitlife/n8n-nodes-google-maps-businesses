# n8n-nodes-google-maps-businesses

An [n8n](https://n8n.io/) community node that runs the **[Apify Google Maps Email Extractor](https://apify.com/renzomacar/google-maps-businesses)** Actor directly from your workflows.

Turn any **search term + location** into a clean lead list with **business name, address, phone, website, rating, and email** scraped from the business site — **no Google API key, no quotas, no setup**. Built for agencies and B2B sales teams doing local outreach.

[n8n](https://n8n.io/) is a [fair-code licensed](https://docs.n8n.io/reference/license/) workflow automation platform.

[Installation](#installation) · [Operations](#operations) · [Credentials](#credentials) · [Usage](#usage) · [Resources](#resources)

## Installation

Follow the [community nodes installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n docs.

In n8n: **Settings → Community Nodes → Install** and enter:

```
n8n-nodes-google-maps-businesses
```

## Operations

- **Run Scraper** — runs the Google Maps Email Extractor Actor and returns one item per business found, including the email scraped from each business website.

## Credentials

This node runs the Actor on **Apify infrastructure billed to your own Apify account**, so you need an Apify API token.

1. Create a free account at [apify.com](https://apify.com/).
2. Copy your API token from **Settings → Integrations** (or use OAuth2).
3. In n8n, create an **Apify API** credential and paste your token.

You only pay Apify's standard **pay-per-result** price for the runs you trigger — there is no extra charge for using this node.

## Usage

1. Add the **Apify Google Maps Email Extractor** node to your workflow.
2. Select your Apify credential.
3. Fill in the search query (e.g. `dentists`), location (e.g. `Austin, Texas`), and the max number of results.
4. Execute. Each business is returned as a separate item — pipe it straight into Google Sheets, a CRM, an email tool, or an AI agent.

This node is also **usable as a tool** by n8n AI Agents, so an agent can fetch local-business leads on demand.

## Compatibility

- Requires n8n with community node support (self-hosted, or n8n Cloud where verified community nodes are enabled).
- Node.js >= 18.10.

## Resources

- [Actor on Apify Store](https://apify.com/renzomacar/google-maps-businesses)
- [Apify + n8n integration docs](https://docs.apify.com/platform/integrations/n8n)
- [n8n community nodes documentation](https://docs.n8n.io/integrations/community-nodes/)

## License

[MIT](LICENSE.md)
