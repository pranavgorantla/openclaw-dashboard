export type Message = {
  role: 'user' | 'assistant' | 'system'
  content: string
}

export type Conversation = {
  id: string
  agentId: string
  title: string
  startedAt: string
  durationSec: number
  status: 'completed' | 'running' | 'failed'
  messages: Message[]
}

export const conversations: Conversation[] = [
  // Aria — Research Analyst
  {
    id: 'conv-1', agentId: 'agent-1', title: 'Q2 Competitor Intelligence Report', startedAt: '2026-06-28T10:00:00Z', durationSec: 290, status: 'running',
    messages: [
      { role: 'system', content: 'You are a senior research analyst at Acme Corp. Research market trends, competitor activity, and industry news. Produce concise, cited summaries with actionable insights.' },
      { role: 'user', content: 'Produce a Q2 competitor intelligence report covering our top 5 competitors. Focus on product announcements, pricing changes, and hiring signals.' },
      { role: 'assistant', content: 'Starting Q2 competitor analysis. Fetching data from 14 sources including earnings calls, press releases, LinkedIn, and industry publications.\n\n**Preliminary findings so far:**\n\n**1. TechCorp** — Announced a new AI-powered analytics suite at $299/seat/mo, undercutting our Pro tier by 18%. 42 open roles in AI/ML posted in the last 30 days (up 180% YoY). Signal: aggressive expansion into our core market.\n\n**2. Meridian Labs** — Quietly raised Series C ($85M) without a press release. Stealth mode on a new product vertical. Three former Acme engineers joined last month.\n\n**3. Vertex Systems** — Dropped enterprise pricing by 22% last week. May be burning to hit ARR targets before their rumored IPO. Negative churn signal.\n\nContinuing analysis for competitors 4 and 5. ETA: 8 minutes.' },
    ],
  },
  {
    id: 'conv-2', agentId: 'agent-1', title: 'Enterprise Prospect Research — TechGiant Co.', startedAt: '2026-06-23T13:00:00Z', durationSec: 175, status: 'completed',
    messages: [
      { role: 'system', content: 'You are a senior research analyst at Acme Corp.' },
      { role: 'user', content: 'Deep-dive research on TechGiant Co. before Monday\'s discovery call. I need: org chart of the buying team, their current tech stack, any pain points mentioned publicly, and 3 conversation hooks.' },
      { role: 'assistant', content: '**TechGiant Co. — Discovery Call Brief**\n\n**Buying Team:**\n- Sarah Okonkwo, VP Operations (likely champion — posted about "AI for ops" 3x on LinkedIn)\n- Marcus Lim, CTO (final approver, technical buyer)\n- Dana Rossi, Procurement (will scrutinize contract terms)\n\n**Current Tech Stack:**\n- Salesforce (CRM), Jira (PM), AWS + Snowflake (infra), 8 FTEs in "automation" roles\n- No current AI agent platform identified\n\n**Pain Points (publicly stated):**\n- Q1 earnings call: "manual processes slowing our ops team" (CFO)\n- Glassdoor: multiple ops team reviews mention repetitive data entry\n- Job post from March: "Ops Automation Specialist" — role unfilled for 4 months\n\n**Conversation Hooks:**\n1. Lead with the 4-month unfilled ops role — position agents as the hire that ships on day one\n2. Reference Sarah\'s LinkedIn posts — she\'s already sold internally, you just need to help her make the case to Marcus\n3. Ask about their Snowflake investment — our data agent integration is a natural fit\n\n**Recommended ask:** 30-day pilot starting with inbox triage + data entry automation.' },
    ],
  },
  {
    id: 'conv-3', agentId: 'agent-1', title: 'Weekly Market Digest — June 24', startedAt: '2026-06-24T07:00:00Z', durationSec: 140, status: 'completed',
    messages: [
      { role: 'system', content: 'You are a senior research analyst at Acme Corp.' },
      { role: 'user', content: 'Generate this week\'s market digest. Top 10 items, one paragraph each, focus on AI and SaaS.' },
      { role: 'assistant', content: '**Week of June 23 — Market Digest**\n\n1. **OpenAI GPT-5 pricing released** — Enterprise tier at $80/1M tokens output. Significantly cheaper than GPT-4o at scale. Implication: commodity pressure on inference costs.\n\n2. **SaaS consolidation accelerates** — 3 sub-$50M ARR companies acquired this week (Dataloop, Kognitive, Fieldwire). Buyer fatigue may follow.\n\n3. **Anthropic announces Claude 4.8 for enterprise** — Context window extended to 500K tokens. Strong for long-document workflows. Relevant to our invoice processing agents.\n\n4. **Gartner: 40% of enterprises will deploy AI agents by Q4 2026** — Up from 12% in 2025. Tailwind for platform players.\n\n5. **GitHub Copilot Workspace GA** — Adds autonomous PR creation. Code Reviewer agents may face feature commoditization risk in 18–24 months.\n\n[+ 5 more items in full report]' },
    ],
  },

  // Max — Inbox Triager
  {
    id: 'conv-4', agentId: 'agent-2', title: 'Daily Inbox Triage — June 28 AM', startedAt: '2026-06-28T08:00:00Z', durationSec: 18, status: 'running',
    messages: [
      { role: 'system', content: 'You triage incoming email for the Acme Corp executive team. Classify emails by urgency, draft one-sentence reply suggestions, and route to the correct owner.' },
      { role: 'user', content: 'Process today\'s inbox. 47 new emails since yesterday 6pm.' },
      { role: 'assistant', content: '**Triage complete — 47 emails processed**\n\n🔴 **URGENT (4)**\n- [Legal] NDA amendment required by EOD — from Meridian Labs counsel → Route: Sarah Chen (Legal)\n- [Customer] TechGiant escalation — missing deliverable → Route: Quinn (AE)\n- [Finance] Wire transfer approval needed — $42,000 → Route: CFO Marcus\n- [Board] Pre-read deck missing from board portal → Route: EA team\n\n🟡 **FOLLOW-UP REQUIRED (12)**\n- 6 customer replies pending responses (avg wait: 31h)\n- 3 vendor invoices requiring sign-off\n- 2 partnership intro requests\n- 1 press inquiry (deadline: tomorrow)\n\n🟢 **FYI / NO ACTION (31)**\n- 14 newsletters → Archived\n- 9 automated notifications → Archived\n- 8 CC\'d threads → Archived\n\n**Draft replies ready** for 6 follow-up emails. View in Gmail drafts folder.' },
    ],
  },
  {
    id: 'conv-5', agentId: 'agent-2', title: 'Nightly Email Digest — June 27', startedAt: '2026-06-27T18:00:00Z', durationSec: 22, status: 'completed',
    messages: [
      { role: 'system', content: 'You triage incoming email for the Acme Corp executive team.' },
      { role: 'user', content: 'Generate the evening digest for Alex Chen. Include key threads, action items, and anything that needs attention tomorrow morning.' },
      { role: 'assistant', content: '**Evening Digest — June 27**\nFor: Alex Chen\n\n**Today\'s volume:** 61 emails processed, 4 flagged urgent, 12 requiring follow-up\n\n**Top threads to review:**\n1. **TechGiant deal** — Quinn sent revised proposal. Marcus Lim opened it twice this afternoon. No reply yet. Suggest: follow-up call tomorrow 9am.\n2. **Acme Q3 roadmap** — 3 engineering leads weighed in with concerns about timeline. Dev flagged 2 PRs that impact roadmap. Worth 15 min tomorrow.\n3. **Partnership with Northstar Labs** — Contract redline came back. Legal says 2 sticking points on IP terms. Call scheduled Thursday.\n\n**Drafts ready for your review:**\n- Reply to Marcus Lim (TechGiant)\n- Reply to Northstar Labs BD team\n- Decline for the Forbes interview request\n\n**Tomorrow\'s morning priorities:**\n- ⏰ 9:00 AM — Onboarding call, Meridian Logistics\n- 📋 10:00 AM — Engineering weekly\n- ✍️ EOD — Q3 board update draft due' },
    ],
  },

  // Quinn — Sales SDR
  {
    id: 'conv-6', agentId: 'agent-3', title: 'Q4 Pipeline Outreach — TechGiant Co.', startedAt: '2026-06-28T09:00:00Z', durationSec: 310, status: 'running',
    messages: [
      { role: 'system', content: 'You are a sales development representative for Acme Corp. Research prospects, craft personalized outreach, and schedule follow-ups.' },
      { role: 'user', content: 'Draft personalized outreach email for TechGiant Co. Contact: Sarah Okonkwo, VP Operations. Research context attached.' },
      { role: 'assistant', content: '**Draft outreach — Sarah Okonkwo, VP Operations, TechGiant Co.**\n\nSubject: 4 months to fill one role — what if you didn\'t have to?\n\nHi Sarah,\n\nI noticed TechGiant posted an Operations Automation Specialist role in March that\'s still open. Four months is a long time to leave an ops gap on the team.\n\nAt Acme, we help companies like yours ship that work in days, not quarters — with AI agents that handle the inbox triage, data entry, and process automation that typically falls on that hire.\n\nYour post from last week about "AI for ops being a 2025 imperative" resonated with exactly the problem we solve. We\'ve helped 3 companies in your space cut ops overhead by 40–60% in the first 90 days.\n\nWould a 20-minute call next week make sense? Happy to show you a live demo with your actual workflows.\n\nBest,\nQuinn (on behalf of Alex Chen)\n\n---\n*Personalization score: 9.1/10 | Predicted open rate: 38% | Best send time: Tuesday 9:15 AM*' },
    ],
  },
  {
    id: 'conv-7', agentId: 'agent-3', title: 'At-Risk Account Renewal — Vertex Inc.', startedAt: '2026-06-26T10:00:00Z', durationSec: 180, status: 'completed',
    messages: [
      { role: 'system', content: 'You are a sales development representative for Acme Corp.' },
      { role: 'user', content: 'Vertex Inc. is flagged as at-risk for churn. Contract renews in 45 days. Draft a renewal outreach that acknowledges their concerns and positions our Q3 roadmap.' },
      { role: 'assistant', content: '**Renewal outreach — Vertex Inc. (AT-RISK)**\n\nSubject: Vertex renewal — let\'s get ahead of this together\n\nHi Jordan,\n\nWith your renewal coming up in 45 days, I wanted to reach out directly — not with a renewal notice, but because I know the last 90 days haven\'t been seamless.\n\nI\'ve pulled together what we know: two support tickets that took longer than they should have, and the data export feature request that\'s been sitting in backlog. Both are addressed in our Q3 release (shipping July 14).\n\nI\'d like to schedule 30 minutes with you before the renewal date to:\n1. Walk through the Q3 roadmap and features specific to your workflows\n2. Offer a dedicated implementation review with our CS team\n3. Structure the renewal terms to reflect your actual usage\n\nWould Thursday or Friday this week work?\n\nThis one matters to us, and I want to make sure we earn the renewal.\n\nAlex Chen, Acme Corp' },
    ],
  },

  // Dev — Code Reviewer
  {
    id: 'conv-8', agentId: 'agent-4', title: 'PR #482 — Auth Middleware Refactor', startedAt: '2026-06-28T08:10:00Z', durationSec: 95, status: 'running',
    messages: [
      { role: 'system', content: 'You are a senior software engineer performing code reviews. Check for security vulnerabilities, performance issues, adherence to conventions, and logic errors.' },
      { role: 'user', content: 'Review PR #482: auth middleware refactor. 1,240 lines changed. Focus on security implications.' },
      { role: 'assistant', content: '**PR #482 Code Review — Auth Middleware Refactor**\n\n🔴 **BLOCKING: 2 security issues**\n\n1. **JWT secret key exposed in config** (line 142, `auth/middleware.ts`)\n   The `JWT_SECRET` fallback `"dev-secret-do-not-use"` will be used in any environment where the env var isn\'t set — including CI. This is a hardcoded secret in a hot path.\n   → Fix: throw at startup if `JWT_SECRET` is missing.\n\n2. **Token refresh doesn\'t invalidate old tokens** (line 287, `auth/refresh.ts`)\n   On token refresh, the old access token remains valid until expiry (15 min). During that window, a stolen token from a compromised session remains usable.\n   → Fix: add token version field to user record, increment on refresh, validate on every request.\n\n🟡 **NON-BLOCKING: 3 warnings**\n- Rate limiting applied after auth check (should be before, line 44)\n- Missing test coverage for the token revocation path (0%)\n- `bcrypt` rounds reduced from 12 to 10 in the new code — intentional?\n\n🟢 **Approved changes:** Session cookie hardening (HttpOnly, SameSite=Strict, Secure) is well-implemented. The PKCE flow addition is correct.\n\n**Verdict:** Changes requested. Address the 2 blocking items before merge.' },
    ],
  },
  {
    id: 'conv-9', agentId: 'agent-4', title: 'PR #471 — RBAC Implementation', startedAt: '2026-06-25T09:00:00Z', durationSec: 120, status: 'completed',
    messages: [
      { role: 'system', content: 'You are a senior software engineer performing security-focused code reviews.' },
      { role: 'user', content: 'Security review of PR #471: role-based access control implementation. Check for privilege escalation paths.' },
      { role: 'assistant', content: '**PR #471 Security Review — RBAC**\n\n**Critical fixes applied during review (3 privilege escalation paths):**\n\n1. **Role assignment bypass** (fixed in commit 3f4a2b1): A user with "Member" role could self-assign "Admin" by directly POSTing to `/api/users/:id/role` without the role-level check. Added `requireRole(\'admin\')` middleware.\n\n2. **Tenant isolation gap** (fixed in commit 8c91d4e): Multi-tenant API endpoints were checking role but not workspace membership. A compromised Member token from Workspace A could read data from Workspace B. Added `requireSameWorkspace()` middleware to all resource routes.\n\n3. **JWT claim not validated** (fixed in commit 1a73f88): The `roles` array in the JWT payload was being trusted without re-validation against the database. An attacker who obtained an old JWT could forge role claims after a role downgrade.\n\n**Approved:** Permission inheritance model is clean. Audit logging for role changes is thorough. Test coverage at 91%.\n\n**PR approved after fixes.** Recommend a penetration test of the RBAC layer before GA.' },
    ],
  },

  // Cleo — Customer Support
  {
    id: 'conv-10', agentId: 'agent-5', title: 'Refund Request — Acme Pro Annual', startedAt: '2026-06-27T11:20:00Z', durationSec: 67, status: 'completed',
    messages: [
      { role: 'system', content: 'You are a customer support specialist for Acme Corp. Resolve tickets by searching the knowledge base, checking order history, and escalating complex issues.' },
      { role: 'user', content: 'Ticket #48291: Customer "Maria C." requesting full refund on annual Pro plan. Purchased 47 days ago. Reason: "not what I expected, too complex."' },
      { role: 'assistant', content: '**Ticket #48291 — Resolution**\n\n**Customer:** Maria C. | Account: maria.c@brightventures.com | Plan: Pro Annual ($1,188/yr)\n**Status:** 47 days into annual plan (within 60-day refund window per policy)\n\n**Actions taken:**\n1. Checked usage: 3 agents created, 12 tasks run, last login 14 days ago → low engagement\n2. Flagged for proactive outreach before processing refund\n3. Sent personalized onboarding offer: 30-min setup session with CS team + 2 months free extension\n\n**Draft response sent:**\n> "Hi Maria, I completely understand — getting started with AI agents has a learning curve. Before we process a refund, our team would love to spend 30 minutes with you getting your first agent fully configured. Many customers who felt the same way are now saving 10+ hours/week. If after that session it still doesn\'t feel right, we\'ll refund in full, no questions. Can we schedule something this week?"\n\n**Ticket status:** Awaiting customer reply (refund not yet processed)\n**Escalation:** None needed' },
    ],
  },
  {
    id: 'conv-11', agentId: 'agent-5', title: 'SLA Breach Escalation — TechGiant', startedAt: '2026-06-27T09:05:00Z', durationSec: 45, status: 'completed',
    messages: [
      { role: 'system', content: 'You are a customer support specialist for Acme Corp.' },
      { role: 'user', content: 'Run SLA audit on open tickets. Flag any that breach the 48-hour SLA.' },
      { role: 'assistant', content: '**SLA Audit Complete — June 27**\n\n**8 breaches found** (>48h open, no resolution)\n\n🔴 **Critical (>72h):**\n- Ticket #47103: TechGiant Co. — Agent sync failure, 84h open. **Escalate immediately.** Large account ($80K ARR).\n- Ticket #47218: Northstar Labs — Data export missing, 76h open.\n\n🟡 **Warning (48–72h):**\n- Tickets #47330, #47441, #47589, #47601, #47702, #47815\n\n**Actions taken:**\n- Priority escalation email sent to CS manager for tickets #47103 and #47218\n- Auto-assigned TechGiant ticket to Senior CS rep Sarah (she owns the account)\n- Sent proactive apology + status update to all 8 affected customers\n- SLA breach report generated and sent to ops@acmecorp.com\n\n**Root cause pattern:** 6 of 8 breaches are related to the same Slack integration bug reported last week. Engineering ticket #ENG-2891 — suggest prioritizing.' },
    ],
  },

  // Finn — Data Cleaner
  {
    id: 'conv-12', agentId: 'agent-6', title: 'Nightly CRM Deduplication — June 25', startedAt: '2026-06-25T02:00:00Z', durationSec: 520, status: 'completed',
    messages: [
      { role: 'system', content: 'You are a data quality engineer. Identify and fix data inconsistencies in CRM exports.' },
      { role: 'user', content: 'Run nightly deduplication on HubSpot contacts created in the last 24 hours. Output a change log.' },
      { role: 'assistant', content: '**Deduplication Run — June 25, 02:00 UTC**\n\n**Scope:** 2,840 contacts processed (24h window)\n\n**Results:**\n- 132 duplicate pairs identified and merged\n- 14 records flagged for human review (ambiguous matches)\n- 0 data loss events (all merges are reversible)\n\n**Top duplicate patterns:**\n1. **Email domain variants** (48 cases): same person with company + personal email\n2. **Name formatting** (39 cases): "J. Smith" vs "John Smith" vs "John R. Smith"\n3. **Company name variants** (28 cases): "Acme Inc" vs "Acme Corp" vs "Acme Corporation"\n4. **True duplicates** (17 cases): exact match, different entry dates\n\n**Phone normalization:** 891 numbers reformatted to E.164 standard\n**Email normalization:** 203 addresses lowercased, 14 invalid formats flagged\n\n**Change log written to:** Google Drive / Data Quality / 2026-06 / dedup-2026-06-25.csv\n**HubSpot sync:** Complete. All merges propagated.' },
    ],
  },

  // Nova — Meeting Notetaker
  {
    id: 'conv-13', agentId: 'agent-7', title: 'Board Meeting Notes — June 27', startedAt: '2026-06-27T17:00:00Z', durationSec: 85, status: 'completed',
    messages: [
      { role: 'system', content: 'You summarize meeting transcripts for Acme Corp. Extract action items, key decisions, open questions, and an executive summary.' },
      { role: 'user', content: 'Summarize the board meeting transcript. 67 minutes, 8 attendees including CEO, CFO, 4 board members, and 2 observers.' },
      { role: 'assistant', content: '**Board Meeting Summary — June 27, 2026**\n*Acme Corp Board of Directors | 3:00 PM – 4:07 PM*\n\n---\n**Executive Summary (3 bullets):**\n- Q2 ARR beat plan by 12% ($4.2M actual vs $3.75M plan); net revenue retention at 118%\n- Board approved Series B extension ($15M) at flat valuation to fund enterprise go-to-market acceleration\n- New independent board member appointed: Dr. Priya Nair (former CTO, Salesforce)\n\n---\n**Key Decisions:**\n✅ Series B extension approved (unanimous)\n✅ Q3 enterprise hiring plan approved (8 AEs, 2 SEs)\n✅ Pricing increase (15%, enterprise tier only) approved for August 1\n\n**Action Items:**\n| Owner | Action | Due |\n|-------|--------|-----|\n| CEO | Send Dr. Nair onboarding materials | June 30 |\n| CFO | Prepare Series B closing docs | July 5 |\n| VP Sales | Submit enterprise hiring plan | July 2 |\n| Legal | Draft pricing change customer notice | July 14 |\n\n**Open Questions:**\n- When to announce Series B publicly (held for July earnings)\n- Churn rate calculation methodology (CFO to reconcile with board model)\n\n---\n*Published to Notion: Board / Minutes / 2026-06-27*\n*Distributed via Slack: #exec-team, #board-updates*' },
    ],
  },
  {
    id: 'conv-14', agentId: 'agent-7', title: 'Engineering Weekly — June 25', startedAt: '2026-06-25T10:00:00Z', durationSec: 60, status: 'completed',
    messages: [
      { role: 'system', content: 'You summarize meeting transcripts for Acme Corp.' },
      { role: 'user', content: 'Summarize the engineering weekly standup. 45 minutes, 12 engineers.' },
      { role: 'assistant', content: '**Engineering Weekly — June 25**\n*12 attendees | 45 min*\n\n**3-Bullet Summary:**\n- Auth middleware refactor (PR #482) in final review; blocks Q3 security milestone\n- Payments pipeline at 94% of Q2 reliability target; 3 incidents this month vs 7 last month\n- Frontend performance initiative shipped: P90 LCP down from 4.2s to 1.8s on dashboard\n\n**5 Action Items:**\n1. @Dev — Complete PR #482 review before Friday → June 27\n2. @Sam — Postmortem for incident #INC-2847 (Stripe webhook timeout) → June 28\n3. @Jamie — Set up observability dashboard for new auth service → July 1\n4. @All — Update Linear estimates before Thursday planning → June 26\n5. @Leads — Review Q3 capacity plan draft in Notion → July 2\n\n**Decisions:** Dropped Rust rewrite proposal (not enough eng capacity in H2). Adopted Playwright for e2e testing (replacing Cypress).' },
    ],
  },

  // Petra — Invoice Processor
  {
    id: 'conv-15', agentId: 'agent-8', title: 'Stripe Invoice Reconciliation — June', startedAt: '2026-06-28T06:00:00Z', durationSec: 30, status: 'failed',
    messages: [
      { role: 'system', content: 'You process vendor invoices for Acme Corp finance. Extract line items, verify against POs, flag discrepancies, and prepare payment approval requests.' },
      { role: 'user', content: 'Reconcile all June invoices from Stripe against POs in the accounting system.' },
      { role: 'assistant', content: '**Invoice Reconciliation — June (FAILED)**\n\nStarting reconciliation for June invoices...\n\nFetching Stripe invoice list... ✓ (47 invoices, $284,120 total)\nLoading PO database... ✓\nMatching invoices to POs...\n\n❌ **Error: Stripe API rate limit exceeded (429)**\n*Retry 1 of 3: failed after 30s backoff*\n*Retry 2 of 3: failed after 60s backoff*\n*Retry 3 of 3: failed after 120s backoff*\n\n**Partial results before failure:**\n- 23 of 47 invoices matched to POs successfully\n- 0 discrepancies found in matched set\n- 24 invoices unprocessed\n\n**Root cause:** Stripe API rate limit (100 req/min) exceeded due to concurrent runs from another process. A rate limit backoff was not configured in the current task version.\n\n**Recommendation:** Retry after 10:00 AM UTC when Stripe rate limit window resets. Add exponential backoff to task config. Engineering ticket created: #ENG-2901.' },
    ],
  },
  {
    id: 'conv-16', agentId: 'agent-8', title: 'Vendor Invoice — Cloudflare May', startedAt: '2026-06-26T10:00:00Z', durationSec: 220, status: 'completed',
    messages: [
      { role: 'system', content: 'You process vendor invoices for Acme Corp finance.' },
      { role: 'user', content: 'Process Cloudflare May invoice. PDF attached. Verify against PO#4821 and prepare payment approval.' },
      { role: 'assistant', content: '**Invoice Processing — Cloudflare May 2026**\n\n**Invoice:** CF-INV-2026-05-00341\n**Amount:** $12,480.00\n**PO Match:** PO#4821 — ✅ Matched\n\n**Line Item Verification:**\n| Service | Billed | PO Amount | Δ |\n|---------|--------|-----------|---|\n| CDN Bandwidth (8.4TB) | $5,040 | $4,800 | +$240 |\n| Workers (2.1B req) | $4,200 | $4,200 | $0 |\n| R2 Storage (12TB) | $1,440 | $1,440 | $0 |\n| DDoS Protection | $1,800 | $1,800 | $0 |\n| **Total** | **$12,480** | **$12,240** | **+$240** |\n\n**⚠️ Discrepancy noted:** CDN bandwidth usage exceeded contract by $240 (5%). Within the 10% overage threshold per contract clause 4.2. No dispute required.\n\n**Payment approval request prepared:**\n- Amount: $12,480.00\n- Approver: Marcus Chen (CFO) — amounts >$10K require CFO sign-off\n- Due date: July 15, 2026 (Net 30)\n- Sent to: finance-approvals@acmecorp.com\n\n**Status:** ✅ Processed. Awaiting CFO approval.' },
    ],
  },
]
