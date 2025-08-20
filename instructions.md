**Task:** **Raw** **Todos** **→** **Structured** **Action** **Plan**
**(Full‑Stack)**

A minimal **full‑stack** **project**:

> **Frontend:** React + TypeScript
>
> a single **textarea** for “Raw Todos” a **Submit** button
>
> a read‑only area showing the **JSON** **output**
>
> **Backend:** Node.js + TypeScript + OpenAI
>
> Expose an API endpoint to accept raw todos and return structured JSON
> as described below.
>
> Frontend should call this backend endpoint.

No auth, no extras.

**Input** **(free** **text)**

Messy, unstructured todos—bullets, fragments, mixed languages,
duplicates, dates, etc.

**Example** **A** **(EN)**

> \- fix login bug maybe tomorrow - fix login bug on mobile
>
> \- deploy v2 and write release notes & send slack

**Example** **B** **(AR)**

> React 10 %

**Example** **C** **(Mixed/time)**

> prepare Q3 deck by Fri; review budget (45min); call mom? gym 30m

**Output** **(JSON)**

An array of structured items.

**Shape**

> \[
>
> {
>
> "title": "string", "description": "string", "priority":
> "high\|medium\|low", "tags": \["string"\], "due_date":
> "YYYY-MM-DD\|null", "estimate_minutes": null, "blocked_by": \[\],
>
> "resources": \[\] }
>
> \]

**Expected** **Output** **for** **Example** **A**

> \[
>
> {
>
> "title": "Fix login bug (web)",
>
> "description": "Reproduce the web login failure, check logs, isolate
> the failing handler, implement and verify the fix.",
>
> "priority": "high",
>
> "tags": \["bug", "auth", "web"\], "due_date": "2025-08-20",
> "estimate_minutes": null, "blocked_by": \[\],
>
> "resources": \[\] },
>
> {
>
> "title": "Fix login bug (mobile)",
>
> "description": "Test mobile login flow across devices, identify
> platform-specific issues, patch and retest.",
>
> "priority": "high",
>
> "tags": \["bug", "auth", "mobile"\], "due_date": "2025-08-20",
> "estimate_minutes": null, "blocked_by": \[\],
>
> "resources": \[\] },
>
> {
>
> "title": "Deploy version 2",
>
> "description": "Prepare release build, run smoke tests, and deploy to
> production with rollback plan.",
>
> "priority": "high",
>
> "tags": \["release", "deploy"\], "due_date": null, "estimate_minutes":
> 30, "blocked_by": \[\],
>
> "resources": \[\] },
>
> {
>
> "title": "Write release notes",
>
> "description": "Summarize changes, known issues, and upgrade steps for
> stakeholders.",
>
> "priority": "medium", "tags": \["docs", "release"\], "due_date": null,
> "estimate_minutes": 20, "blocked_by": \[\], "resources": \[\]
>
> },
>
> {
>
> "title": "Announce release on Slack",
>
> "description": "Post concise highlights with link to release notes in
> \#eng-announcements.",
>
> "priority": "medium",
>
> "tags": \["comms", "release"\], "due_date": null, "estimate_minutes":
> 10,
>
> "blocked_by": \["Write release notes"\], "resources": \[\]
>
> } \]

**Expected** **Output** **for** **Example** **B**

> \[
>
> {
>
> "title": " React",
>
> "description": "
>
> .",
>
> "priority": "medium", "tags": \["react", " "\], "due_date": null,
> "estimate_minutes": 60, "blocked_by": \[\], "resources": \[\]
>
> }, {
>
> "title": " ",
>
> "description": " CTA .", "priority": "medium",
>
> "tags": \["frontend", "landing"\], "due_date": null,
> "estimate_minutes": 90, "blocked_by": \[\],
>
> "resources": \[\] },
>
> {
>
> "title": "10 %",
>
> "description": " .", "priority": "high",
>
> "tags": \[" " ," "\], "due_date": null, "estimate_minutes": 15,
> "blocked_by": \[\], "resources": \[\]
>
> } \]

**Expected** **Output** **for** **Example** **C**

> \[
>
> {
>
> "title": "Prepare Q3 presentation deck",
>
> "description": "Outline KPIs, wins, risks, and roadmap. Add charts for
> revenue and retention.",
>
> "priority": "high",
>
> "tags": \["planning", "q3"\], "due_date": "2025-08-22",
> "estimate_minutes": 90, "blocked_by": \[\], "resources": \[\]
>
> }, {
>
> "title": "Review budget",
>
> "description": "Scan expense lines, flag anomalies, and note
> adjustments for next cycle.",
>
> "priority": "medium", "tags": \["finance", "ops"\], "due_date": null,
> "estimate_minutes": 45, "blocked_by": \[\], "resources": \[\]
>
> }, {
>
> "title": "Call mom",
>
> "description": "Quick check-in and confirm weekend plans.",
> "priority": "low",
>
> "tags": \["personal"\], "due_date": null, "estimate_minutes": 10,
> "blocked_by": \[\], "resources": \[\]
>
> }, {
>
> "title": "Go to the gym",
>
> "description": "30-minute cardio session and light stretching.",
> "priority": "low",
>
> "tags": \["health"\], "due_date": null, "estimate_minutes": 30,
> "blocked_by": \[\], "resources": \[\]
>
> } \]

**Use** **Cases**

> Convert messy meeting notes into a clear action plan for execution.
> Turn personal to-dos into prioritized, time-estimated tasks. Normalize
> mixed-language lists into consistent, structured items.

Split compound tasks (e.g., “deploy & write notes & announce”) into
trackable units.

Extract dates/estimates from text for scheduling or export.
