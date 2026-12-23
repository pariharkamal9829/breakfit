# Hook: on-storefront-save
# Trigger: file save in app/ or components/storefront/
# Event: afterFileSave
# Pattern: app/**/*.tsx, app/**/*.ts, components/storefront/**/*.tsx

When any storefront file is saved, run the following checks silently and report
only if something fails:

1. TypeScript: `npx tsc --noEmit` — report any new type errors introduced by this save.
2. Import check: confirm no `<img>` tags were added (must use next/image).
3. Colour check: warn if any purple/blue-purple hex values or Tailwind classes
   (purple-*, violet-*, indigo-*, blue-*) appear in the saved file.
4. Heading case: warn if any heading text is ALL CAPS (more than 3 consecutive uppercase words).
5. CTA copy: warn if any button text matches "Get Started", "Learn More", "Buy Now",
   "Shop Now", or "Submit" — suggest a named action instead.

If all checks pass, respond with nothing (silent pass).
If any check fails, respond with a one-line warning per failure, prefixed with ⚠️.
