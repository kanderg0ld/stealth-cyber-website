import { defineCliConfig } from 'sanity/cli'

// The Studio build only exposes SANITY_STUDIO_* variables; the NEXT_PUBLIC_*
// names are kept as a fallback for existing local .env files.
export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID || process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
    dataset: process.env.SANITY_STUDIO_DATASET || process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  },
})
