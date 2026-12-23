# Skill: next-dev-loop
# Version: 1.0.0
# Domain: Inspect → Edit → Verify loop for every Next.js page

## Purpose
Never ship a page change without verifying it against the running dev server.
Apply this skill whenever editing any file under `app/` or `components/`.

---

## The Loop (run every time you edit a page)

```
1. INSPECT  → read the current file before changing it
2. EDIT     → make the targeted change (smallest diff that solves the problem)
3. BUILD    → check for TypeScript/ESLint errors: `npx tsc --noEmit && npm run lint`
4. VERIFY   → confirm the page renders correctly in the browser (use Playwright MCP or describe what to check)
5. DONE     → only mark complete when no errors and UI is correct
```

---

## Dev Server Commands

```powershell
# Start dev server (run in background terminal)
npm run dev
# → available at http://localhost:3000

# TypeScript check only (fast)
npx tsc --noEmit

# ESLint check
npx next lint

# Full build check (catches issues tsc misses)
npm run build

# Check a specific route compiles correctly
npx tsc --noEmit && curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/products
```

---

## Next.js App Router Gotchas (always check)

### Server vs Client boundary
```tsx
// WRONG — async Server Component cannot use hooks
export default async function Page() {
  const [state, setState] = useState() // ❌ Error
}

// CORRECT — split at the boundary
// page.tsx (Server Component)
export default async function Page() {
  const data = await fetchData()
  return <ClientComponent initialData={data} />
}

// ClientComponent.tsx
'use client'
export function ClientComponent({ initialData }) {
  const [state, setState] = useState(initialData) // ✓
}
```

### Hydration errors
Common causes to check after every edit:
1. Date/time rendered server-side that differs client-side → use `suppressHydrationWarning` or render in `useEffect`
2. `Math.random()` or `Date.now()` in a Server Component → move to client or pass as prop
3. Browser-only APIs (`window`, `localStorage`) in Server Component → guard with `typeof window !== 'undefined'`
4. Nested `<p>` tags (e.g. `<p><div>`) — invalid HTML causes hydration mismatch

### Dynamic imports for heavy components
```tsx
// Three.js canvas, charts, rich text editors — always dynamic with ssr: false
const HeroCanvas = dynamic(() => import('@/components/HeroCanvas'), {
  ssr: false,
  loading: () => <div className="h-[500px] bg-neutral-100 animate-pulse" />,
})
```

### Route Handler returns
```typescript
// Always return Response, never plain objects from route handlers
export async function GET() {
  return Response.json({ data }) // ✓
  return { data }                // ❌ — not a valid Response
}
```

---

## Verification Checklist (run after every page edit)

```
[ ] `npx tsc --noEmit` — zero TypeScript errors
[ ] `npx next lint` — zero ESLint errors
[ ] No console errors in browser DevTools
[ ] No hydration warnings in browser DevTools
[ ] Page renders correctly on 375px (mobile)
[ ] Page renders correctly on 1280px (desktop)
[ ] Interactive elements work (buttons, forms, drawers)
[ ] Network tab: no failed API calls (4xx/5xx)
[ ] Performance: no layout shift visible on page load
[ ] `next build` succeeds with no errors (run before every PR)
```

---

## Error Patterns and Fixes

| Error | Cause | Fix |
|---|---|---|
| `Hooks can only be called in the body of a function component` | Using hook in Server Component | Add `'use client'` directive |
| `Text content did not match` | Server/client HTML mismatch | Move dynamic content to `useEffect` or Client Component |
| `cannot read properties of undefined` in RSC | Null check missing on Supabase result | Optional chain: `data?.field` |
| `Dynamic server usage` warning | `cookies()` or `headers()` in a statically cached route | Add `export const dynamic = 'force-dynamic'` |
| `Module not found` | Missing import or wrong path casing on Windows | Check exact filename casing |
| Build fails with `Page ... is missing 'generateStaticParams'` | Dynamic route without params generation | Add `generateStaticParams` or `export const dynamic = 'force-dynamic'` |
