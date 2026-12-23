# Hook: on-admin-save
# Trigger: file save in app/admin/ or components/admin/
# Event: afterFileSave
# Pattern: app/admin/**/*.tsx, app/admin/**/*.ts, components/admin/**/*.tsx

When any admin file is saved, check:

1. Auth guard: every admin page/layout must contain either `redirect('/')` or
   a Supabase `is_admin` check. Warn if neither is found in the file.
2. Audit log: every API route under app/admin/api or app/api/ that performs a
   mutating operation (POST/PUT/PATCH/DELETE) should call `logAdminAction(...)`.
   Warn if a mutation handler is present but no audit log call is found.
3. TypeScript: `npx tsc --noEmit` — report new type errors from this save.

Silent on pass. One-line ⚠️ warning per failure.
