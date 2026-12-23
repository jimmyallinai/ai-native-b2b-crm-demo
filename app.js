'use strict';

const INITIAL_STATE = {
  tab: 'workbench',
  selectedLeadId: 'lead-1',
  selectedThreadId: 'lead-1',
  outboundPaused: false,
  toast: '',
  leads: [
    {
      id: 'lead-1',
      name: 'Sarah Jenkins',
      initials: 'SJ',
      role: 'VP of Growth',
      company: 'Northstar Digital Agency',
      location: 'Austin, TX',
      channel: 'WhatsApp + Slack',
      stage: 'proposal',
      value: 18500,
      score: 92,
      lastContact: '2h ago',
      email: 'sarah@northstardigital.io',
      phone: '+1 (512) 555-0194',
      summary: 'Scaling outbound for 14 SaaS retainer clients. Wants unified Lead 360 + WhatsApp/Slack follow-up automation with mandatory human approval before client messages.',
      memories: [
        { id: 'm1', status: 'confirmed', text: 'Prefers async Loom + Slack updates; no cold phone calls before 10:00 AM CST.', source: 'SQL Verified · Dec 19' },
        { id: 'm2', status: 'confirmed', text: 'Budget cap $20k for Q1 rollout; requires strict tenant isolation across 14 agency clients.', source: 'Call Notes · Dec 20' },
        { id: 'm3', status: 'candidate', text: 'Interested in adding automated Stripe invoice reminders in Phase 2.', source: 'Candidate · Extracted from WhatsApp' }
      ],
      messages: [
        { dir: 'in', ch: 'WhatsApp', time: '09:14 AM', text: 'Hi! Saw your CRM follow-up workflow demo. Can it sync replies from WhatsApp directly into our Slack #client-ops channel?' },
        { dir: 'out', ch: 'WhatsApp', time: '09:22 AM', text: 'Yes — every inbound WhatsApp message updates the SQL lead record, posts a structured summary to Slack, and queues a draft reply for your 1-click approval.' },
        { dir: 'in', ch: 'WhatsApp', time: '11:05 AM', text: 'Love that it never sends unapproved texts. Can you send over the Phase 1 milestone breakdown for 14 client workspaces?' }
      ]
    },
    {
      id: 'lead-2',
      name: 'Marcus Vance',
      initials: 'MV',
      role: 'Head of RevOps',
      company: 'Apex Cloud Systems',
      location: 'Denver, CO',
      channel: 'Slack Connect',
      stage: 'qualified',
      value: 24000,
      score: 86,
      lastContact: '5h ago',
      email: 'mvance@apexcloud.co',
      phone: '+1 (303) 555-0148',
      summary: 'Replacing brittle Zapier zaps causing duplicate HubSpot contacts and missed follow-ups. Needs idempotent lead sync + stalled-deal risk radar.',
      memories: [
        { id: 'm4', status: 'confirmed', text: 'Currently losing ~12% of inbound leads due to webhook retries creating duplicate deals.', source: 'SQL Verified · Dec 18' },
        { id: 'm5', status: 'confirmed', text: 'Security team requires audit logs for every AI-proposed CRM field mutation.', source: 'Security Checklist · Dec 21' }
      ],
      messages: [
        { dir: 'in', ch: 'Slack', time: 'Yesterday', text: 'Our Zapier pipeline duplicated 9 deals during a webhook burst last week. How does RevPilot handle idempotency?' },
        { dir: 'out', ch: 'Slack', time: 'Yesterday', text: 'Every inbound event carries a composite tenant_id + dedupe_key unique constraint at the Postgres layer, so concurrent bursts drop duplicates to 0.' }
      ]
    },
    {
      id: 'lead-3',
      name: 'Elena Rostova',
      initials: 'ER',
      role: 'Managing Partner',
      company: 'Brightline Performance',
      location: 'New York, NY',
      channel: 'WhatsApp',
      stage: 'new',
      value: 12000,
      score: 79,
      lastContact: '1d ago',
      email: 'elena@brightlineperf.com',
      phone: '+1 (212) 555-0177',
      summary: 'Boutique B2B lead-gen agency needing automated 5-touch follow-up sequences triggered when prospects open proposals without replying.',
      memories: [
        { id: 'm6', status: 'confirmed', text: 'Needs HubSpot + WhatsApp Business API bridge with zero spam guarantee.', source: 'Intake Form · Dec 21' }
      ],
      messages: [
        { dir: 'in', ch: 'WhatsApp', time: 'Yesterday', text: 'Do you support 3-day stalled proposal reminders that pause automatically if the client replies on email or WhatsApp?' }
      ]
    },
    {
      id: 'lead-4',
      name: 'David Chen',
      initials: 'DC',
      role: 'Founder',
      company: 'MetricFlow SaaS',
      location: 'San Francisco, CA',
      channel: 'Slack Connect',
      stage: 'won',
      value: 15000,
      score: 96,
      lastContact: 'Closed Won',
      email: 'david@metricflow.dev',
      phone: '+1 (415) 555-0123',
      summary: 'Live in production with 4-step AI qualification, Slack approval cards, and daily stalled-pipeline digest.',
      memories: [
        { id: 'm7', status: 'confirmed', text: 'Signed Phase 1 ($15k); average lead response latency dropped from 4.2h to 6m.', source: 'Onboarding Record · Dec 12' }
      ],
      messages: [
        { dir: 'in', ch: 'Slack', time: 'Dec 20', text: 'Approval queue is running smoothly. Zero unapproved outbound messages since launch.' }
      ]
    }
  ],
  approvals: [
    {
      id: 'apr-101',
      leadId: 'lead-1',
      leadName: 'Sarah Jenkins · Northstar Digital',
      channel: 'WhatsApp Business',
      actionType: 'Outbound Follow-Up Draft',
      risk: 'Medium · External Send',
      status: 'pending',
      createdAt: '11:08 AM',
      draft: 'Hi Sarah — attaching our Phase 1 milestone scope for Northstar (14 tenant-isolated workspaces, WhatsApp <-> Slack bidirectional sync, and 1-click approval queue). Target delivery: 10 business days, $18,500 fixed. Want me to drop a 3-min walkthrough in Slack?',
      evidence: ['SQL: Deal=$18.5k', 'Memory#m1: Async Slack preferred', 'Memory#m2: 14-tenant RLS', 'No unverified SLA claims']
    },
    {
      id: 'apr-102',
      leadId: 'lead-2',
      leadName: 'Marcus Vance · Apex Cloud',
      channel: 'Slack #apex-revops',
      actionType: 'CRM Stage Update + Alert',
      risk: 'Low · Internal Write',
      status: 'pending',
      createdAt: '10:42 AM',
      draft: 'Move Apex Cloud Systems from Qualified -> Proposal and post idempotency benchmark report (12 concurrent requests -> 0 duplicates) to #apex-revops.',
      evidence: ['SQL: Last reply 5h ago', 'Memory#m4: Duplicate deal pain', 'Audit Log Enabled']
    },
    {
      id: 'apr-103',
      leadId: 'lead-3',
      leadName: 'Elena Rostova · Brightline',
      channel: 'WhatsApp Business',
      actionType: 'Stalled Proposal Nudge (Day 3)',
      risk: 'Medium · External Send',
      status: 'pending',
      createdAt: '09:30 AM',
      draft: 'Hi Elena — quick follow-up on the HubSpot + WhatsApp sequence architecture. Happy to spin up a sandbox using 10 of your sample leads so your team can test the auto-pause trigger.',
      evidence: ['Rule: 24h no-reply trigger', 'Memory#m6: Zero-spam requirement']
    }
  ],
  sequences: [
    { step: 'Trigger', type: 'normal', title: 'Inbound Lead / Stalled 48h', desc: 'Webhook or SQL scheduler detects new lead or silent proposal.' },
    { step: 'Context', type: 'ai', title: 'Lead 360 + Verified Memory', desc: 'Fetches SQL deal truth + confirmed memories only (unverified candidates excluded).' },
    { step: 'Drafting', type: 'ai', title: 'AI Channel-Aware Draft', desc: 'Generates concise WhatsApp or Slack message with explicit field citations.' },
    { step: 'Safety Gate', type: 'gate', title: 'Human-in-the-Loop Approval', desc: 'Mandatory 1-click Approve / Edit / Reject card. Zero autonomous outbound.' },
    { step: 'Dispatch', type: 'normal', title: 'Idempotent Send + Audit', desc: 'Dispatches via WhatsApp/Slack with requestKey and logs immutable audit row.' }
  ],
  auditLog: [
    { time: '11:08 AM', actor: 'RevPilot Agent', action: 'PROPOSE_SEND', target: 'Sarah Jenkins (WhatsApp)', result: 'Awaiting Human Approval', key: 'req_98f2a1' },
    { time: '10:42 AM', actor: 'RevPilot Agent', action: 'PROPOSE_STAGE', target: 'Marcus Vance (Proposal)', result: 'Awaiting Human Approval', key: 'req_98f1c4' },
    { time: '09:22 AM', actor: 'Ops Manager', action: 'APPROVE_SEND', target: 'Sarah Jenkins (WhatsApp)', result: 'Delivered (HTTP 200)', key: 'req_98e902' },
    { time: 'Yesterday', actor: 'System Guard', action: 'DEDUPE_DROP', target: 'Apex Webhook Burst', result: 'Blocked 9 duplicate inserts', key: 'req_98c441' }
  ]
};

let state = JSON.parse(JSON.stringify(INITIAL_STATE));
state.scriptStep = 0;
state.scriptText = '';
let scriptTimers = [];

function clearScriptTimers() {
  scriptTimers.forEach(t => clearTimeout(t));
  scriptTimers = [];
}

function playDemoScript() {
  clearScriptTimers();
  state = JSON.parse(JSON.stringify(INITIAL_STATE));
  state.scriptStep = 1;
  state.scriptText = 'STEP 1/3 · Lead 360 detects stalled $18.5k US agency deal — AI drafts cited WhatsApp reply';
  render();

  scriptTimers.push(setTimeout(() => {
    selectLead('lead-1');
    confirmMemory('lead-1', 'm3');
  }, 2600));

  scriptTimers.push(setTimeout(() => {
    state.scriptStep = 2;
    state.scriptText = 'STEP 2/3 · Human-in-the-Loop Gate: 1-click Approve dispatches WhatsApp & moves Apex deal to Proposal';
    render();
  }, 5800));

  scriptTimers.push(setTimeout(() => {
    handleApproval('apr-101', 'approved');
  }, 8200));

  scriptTimers.push(setTimeout(() => {
    handleApproval('apr-102', 'approved');
  }, 11400));

  scriptTimers.push(setTimeout(() => {
    state.tab = 'inbox';
    state.selectedThreadId = 'lead-1';
    state.scriptText = 'STEP 2/3 · Approved reply synced live into Unified WhatsApp & Slack Inbox (0 unapproved sends)';
    render();
  }, 14800));

  scriptTimers.push(setTimeout(() => {
    state.tab = 'followups';
    state.scriptStep = 3;
    state.scriptText = 'STEP 3/3 · 5-Step Follow-Up Engine + Immutable Audit Trail logged with idempotent requestKeys';
    render();
  }, 20500));

  scriptTimers.push(setTimeout(() => {
    state.tab = 'pipeline';
    state.scriptText = 'COMPLETE · Median response 4.2h -> 6.2m | 0 unapproved sends | 0 duplicate CRM records';
    render();
  }, 27000));
}

function showToast(msg) {
  state.toast = msg;
  render();
  setTimeout(() => {
    if (state.toast === msg) { state.toast = ''; render(); }
  }, 2800);
}

function setTab(tab) { state.tab = tab; render(); }
function selectLead(id) { state.selectedLeadId = id; state.selectedThreadId = id; render(); }

function handleApproval(id, decision) {
  const item = state.approvals.find(a => a.id === id);
  if (!item || item.status !== 'pending') return;
  item.status = decision;
  const now = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  state.auditLog.unshift({
    time: now,
    actor: 'Sales Lead (Human)',
    action: decision === 'approved' ? 'APPROVE_EXECUTE' : 'REJECT_ACTION',
    target: item.leadName,
    result: decision === 'approved' ? `Executed via ${item.channel}` : 'Blocked & Logged',
    key: 'req_' + Math.random().toString(16).slice(2, 8)
  });
  if (decision === 'approved') {
    const lead = state.leads.find(l => l.id === item.leadId);
    if (lead && item.actionType.includes('Outbound')) {
      lead.messages.push({ dir: 'out', ch: item.channel.includes('Slack') ? 'Slack' : 'WhatsApp', time: now, text: item.draft });
    }
    if (lead && item.actionType.includes('Stage')) {
      lead.stage = 'proposal';
    }
    showToast(`Approved & executed: ${item.leadName}`);
  } else {
    showToast(`Rejected & logged to audit trail: ${item.leadName}`);
  }
}

function confirmMemory(leadId, memId) {
  const lead = state.leads.find(l => l.id === leadId);
  if (!lead) return;
  const mem = lead.memories.find(m => m.id === memId);
  if (mem) {
    mem.status = 'confirmed';
    mem.source = 'Human Verified · Just now';
    showToast('Memory promoted to SQL Verified Truth');
  }
}

function runDiagnosis(leadId) {
  const lead = state.leads.find(l => l.id === leadId);
  if (!lead) return;
  const newId = 'apr-' + Math.floor(200 + Math.random() * 700);
  state.approvals.unshift({
    id: newId,
    leadId: lead.id,
    leadName: `${lead.name} · ${lead.company}`,
    channel: lead.channel.includes('Slack') ? 'Slack Connect' : 'WhatsApp Business',
    actionType: 'AI Diagnostic Follow-Up',
    risk: 'Medium · External Send',
    status: 'pending',
    createdAt: 'Just now',
    draft: `Hi ${lead.name.split(' ')[0]} — following up on ${lead.company}'s automation scope ($${lead.value.toLocaleString()}). Based on your verified notes, I prepared a 1-page architecture checklist with zero-duplicate webhook guarantees. Ready to review?`,
    evidence: [`SQL: Stage=${lead.stage}`, `Score=${lead.score}/100`, `${lead.memories.filter(m=>m.status==='confirmed').length} Verified Memories`]
  });
  state.auditLog.unshift({
    time: 'Just now',
    actor: 'RevPilot Agent',
    action: 'DIAGNOSE_DRAFT',
    target: `${lead.name} (${lead.company})`,
    result: 'Queued for Human Approval',
    key: 'req_' + Math.random().toString(16).slice(2, 8)
  });
  state.tab = 'workbench';
  showToast(`Generated cited follow-up proposal for ${lead.name}`);
}

function advanceStage(leadId) {
  const order = ['new', 'qualified', 'proposal', 'won'];
  const lead = state.leads.find(l => l.id === leadId);
  if (!lead) return;
  const idx = order.indexOf(lead.stage);
  lead.stage = order[(idx + 1) % order.length];
  showToast(`Moved ${lead.company} to ${lead.stage.toUpperCase()}`);
}

function togglePause() {
  state.outboundPaused = !state.outboundPaused;
  showToast(state.outboundPaused ? 'Global Outbound Kill-Switch ENABLED' : 'Outbound Queue Resumed (Approval Required)');
}

function resetDemo() {
  state = JSON.parse(JSON.stringify(INITIAL_STATE));
  showToast('Demo state reset to initial B2B seed data');
}

function renderWorkbench() {
  const pendingCount = state.approvals.filter(a => a.status === 'pending').length;
  const pipelineVal = state.leads.reduce((s, l) => s + l.value, 0);
  const selectedLead = state.leads.find(l => l.id === state.selectedLeadId) || state.leads[0];

  return `
    <div class="grid-4">
      <div class="card">
        <div class="kpi-label">Active B2B Pipeline</div>
        <div class="kpi-val">$${(pipelineVal / 1000).toFixed(1)}k</div>
        <div class="kpi-delta">+24% vs last 30 days · 4 active accounts</div>
      </div>
      <div class="card">
        <div class="kpi-label">Human Approval Queue</div>
        <div class="kpi-val">${pendingCount}</div>
        <div class="kpi-delta warn">${pendingCount} external drafts gated before send</div>
      </div>
      <div class="card">
        <div class="kpi-label">Median Lead Response</div>
        <div class="kpi-val">6.2m</div>
        <div class="kpi-delta">Down from 4.2h manual triage</div>
      </div>
      <div class="card">
        <div class="kpi-label">Unapproved Sends / Dupes</div>
        <div class="kpi-val">0 / 0</div>
        <div class="kpi-delta">100% citation-gated & idempotent</div>
      </div>
    </div>

    <div class="grid-2">
      <div class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Human-in-the-Loop Action Approval Queue</h2>
            <div class="card-sub">Every outbound WhatsApp / Slack message & CRM mutation requires explicit approval</div>
          </div>
          <span class="chip ${state.outboundPaused ? 'red' : 'blue'}">${state.outboundPaused ? 'Kill-Switch ON' : 'Controlled Mode'}</span>
        </div>
        ${state.approvals.map(a => `
          <div class="approval-card ${a.status}">
            <div class="approval-head">
              <div>
                <strong>${a.leadName}</strong>
                <div style="font-size:12px;color:var(--muted)">${a.actionType} · ${a.channel} · ${a.createdAt}</div>
              </div>
              <span class="chip ${a.status === 'approved' ? 'green' : a.status === 'rejected' ? 'red' : 'amber'}">
                ${a.status === 'pending' ? a.risk : a.status.toUpperCase()}
              </span>
            </div>
            <div class="approval-msg">${a.draft}</div>
            <div class="evidence-bar">
              ${a.evidence.map(e => `<span class="evidence-tag">✓ ${e}</span>`).join('')}
            </div>
            ${a.status === 'pending' ? `
              <div style="display:flex;gap:8px;">
                <button class="btn btn-success btn-sm" ${state.outboundPaused ? 'disabled style="opacity:0.5;cursor:not-allowed"' : ''} onclick="handleApproval('${a.id}','approved')">Approve & Dispatch</button>
                <button class="btn btn-danger btn-sm" onclick="handleApproval('${a.id}','rejected')">Reject & Log</button>
              </div>
            ` : `<div style="font-size:12px;font-weight:600;color:${a.status==='approved'?'var(--success)':'var(--danger)'}">Status recorded in immutable audit trail.</div>`}
          </div>
        `).join('')}
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Lead 360° Intelligence Panel</h2>
            <div class="card-sub">Single SQL source of truth + verified memory boundaries</div>
          </div>
          <button class="btn btn-primary btn-sm" onclick="runDiagnosis('${selectedLead.id}')">Generate Follow-Up Draft</button>
        </div>

        <div style="margin-bottom:14px;">
          ${state.leads.map(l => `
            <div class="lead-row ${l.id === selectedLead.id ? 'selected' : ''}" onclick="selectLead('${l.id}')">
              <div class="lead-meta">
                <div class="avatar">${l.initials}</div>
                <div>
                  <div class="lead-name">${l.name} <span style="font-weight:500;color:var(--muted)">· ${l.company}</span></div>
                  <div class="lead-co">${l.channel} · ${l.location} · ${l.lastContact}</div>
                </div>
              </div>
              <div style="text-align:right">
                <div style="font-weight:800;color:var(--primary)">$${l.value.toLocaleString()}</div>
                <span class="chip ${l.stage==='won'?'green':l.stage==='proposal'?'blue':'amber'}" style="font-size:10.5px;padding:1px 7px">${l.stage.toUpperCase()}</span>
              </div>
            </div>
          `).join('')}
        </div>

        <div style="border-top:1px solid var(--border);padding-top:14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <strong>${selectedLead.name} (${selectedLead.role})</strong>
            <span class="chip green">AI Fit Score: ${selectedLead.score}/100</span>
          </div>
          <p style="font-size:12.5px;color:#334155;margin:0 0 12px;">${selectedLead.summary}</p>
          <div style="font-size:11.5px;font-weight:700;text-transform:uppercase;color:var(--muted);margin-bottom:6px;">Verified Account Memories</div>
          ${selectedLead.memories.map(m => `
            <div class="timeline-item">
              <div class="tl-dot ${m.status==='confirmed'?'green':'amber'}"></div>
              <div style="flex:1">
                <div style="font-size:12.5px;">${m.text}</div>
                <div style="font-size:11px;color:var(--muted);display:flex;justify-content:space-between;margin-top:3px;">
                  <span>${m.source}</span>
                  ${m.status === 'candidate' ? `<button class="btn btn-sm" style="padding:1px 8px;font-size:11px" onclick="confirmMemory('${selectedLead.id}','${m.id}')">Confirm Fact</button>` : '<span style="color:var(--success);font-weight:600">Verified</span>'}
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderInbox() {
  const thread = state.leads.find(l => l.id === state.selectedThreadId) || state.leads[0];
  return `
    <div class="inbox-layout">
      <div class="card" style="padding:12px;">
        <div class="card-title" style="margin-bottom:10px;">Unified WhatsApp & Slack Inbox</div>
        ${state.leads.map(l => `
          <div class="lead-row ${l.id === thread.id ? 'selected' : ''}" onclick="selectLead('${l.id}')">
            <div class="lead-meta">
              <div class="avatar">${l.initials}</div>
              <div>
                <div class="lead-name">${l.name}</div>
                <div class="lead-co">${l.company} · ${l.channel}</div>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
      <div class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">${thread.name} · ${thread.company}</h2>
            <div class="card-sub">${thread.email} · ${thread.phone} · Synced with ${thread.channel}</div>
          </div>
          <button class="btn btn-primary btn-sm" onclick="runDiagnosis('${thread.id}')">Draft AI Reply for Approval</button>
        </div>
        <div class="chat-box">
          ${thread.messages.map(m => `
            <div class="chat-bubble ${m.dir === 'in' ? 'chat-in' : 'chat-out'}">
              <div style="font-size:10.5px;opacity:0.75;margin-bottom:3px;font-weight:600">${m.ch} · ${m.time}</div>
              <div>${m.text}</div>
            </div>
          `).join('')}
        </div>
        <div style="margin-top:12px;display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--muted);">
          <span>Direct unapproved AI sending is disabled by workspace policy.</span>
          <button class="btn btn-sm" onclick="setTab('workbench')">Open Approval Queue →</button>
        </div>
      </div>
    </div>
  `;
}

function renderPipeline() {
  const cols = [
    { id: 'new', title: 'New Inbound' },
    { id: 'qualified', title: 'Qualified' },
    { id: 'proposal', title: 'Proposal & Review' },
    { id: 'won', title: 'Closed Won' }
  ];
  return `
    <div class="card" style="margin-bottom:16px;">
      <div class="card-header" style="margin-bottom:0;">
        <div>
          <h2 class="card-title">B2B Deal Pipeline (SQL Source of Truth)</h2>
          <div class="card-sub">Click "Advance Stage" on any card to simulate live state updates synced to Slack & follow-up triggers</div>
        </div>
      </div>
    </div>
    <div class="kanban">
      ${cols.map(c => {
        const items = state.leads.filter(l => l.stage === c.id);
        const total = items.reduce((s, x) => s + x.value, 0);
        return `
          <div class="kanban-col">
            <div class="kanban-head">
              <span>${c.title} (${items.length})</span>
              <span style="color:var(--primary)">$${(total/1000).toFixed(1)}k</span>
            </div>
            ${items.map(l => `
              <div class="deal-card">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
                  <strong>${l.company}</strong>
                  <span class="deal-val">$${l.value.toLocaleString()}</span>
                </div>
                <div style="font-size:12px;color:var(--muted);margin-bottom:8px;">${l.name} · ${l.role}</div>
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <span class="chip blue" style="font-size:10.5px">${l.channel}</span>
                  <button class="btn btn-sm" onclick="advanceStage('${l.id}')">Advance →</button>
                </div>
              </div>
            `).join('')}
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function renderFollowups() {
  return `
    <div class="card" style="margin-bottom:18px;">
      <div class="card-header">
        <div>
          <h2 class="card-title">Automated Follow-Up Orchestration Canvas</h2>
          <div class="card-sub">Deterministic triggers + citation-backed AI drafting + mandatory human approval gate</div>
        </div>
        <span class="chip green">Zero-Spam Policy Active</span>
      </div>
      <div class="flow-canvas">
        ${state.sequences.map((s, idx) => `
          <div class="flow-node ${s.type}">
            <div style="font-size:11px;font-weight:700;text-transform:uppercase;color:var(--primary);margin-bottom:4px;">0${idx+1} · ${s.step}</div>
            <div style="font-weight:700;font-size:13.5px;margin-bottom:5px;">${s.title}</div>
            <div style="font-size:12px;color:var(--muted);">${s.desc}</div>
          </div>
          ${idx < state.sequences.length - 1 ? '<div class="flow-arrow">→</div>' : ''}
        `).join('')}
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <div>
          <h2 class="card-title">Immutable Execution & Governance Audit Log</h2>
          <div class="card-sub">Every proposal, approval, rejection, and dedupe guard event is persisted with a requestKey</div>
        </div>
      </div>
      <table class="audit-table">
        <thead>
          <tr><th>Time</th><th>Actor</th><th>Event</th><th>Target</th><th>Outcome</th><th>Request Key</th></tr>
        </thead>
        <tbody>
          ${state.auditLog.map(row => `
            <tr>
              <td>${row.time}</td>
              <td><strong>${row.actor}</strong></td>
              <td><span class="chip blue" style="font-size:11px">${row.action}</span></td>
              <td>${row.target}</td>
              <td>${row.result}</td>
              <td><code>${row.key}</code></td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function render() {
  const pending = state.approvals.filter(a => a.status === 'pending').length;
  const tabTitles = {
    workbench: 'AI-Native B2B CRM & Approval Workbench',
    inbox: 'WhatsApp & Slack Unified Inbox',
    pipeline: 'B2B Sales Pipeline & Lead 360',
    followups: 'Automated Follow-Up Engine & Audit Trail'
  };

  document.getElementById('app').innerHTML = `
    <aside class="sidebar">
      <div class="brand">
        <div class="brand-mark">RP</div>
        <div>
          <div class="brand-name">RevPilot AI</div>
          <div class="brand-sub">B2B CRM & Follow-Up Hub</div>
        </div>
      </div>
      <div class="nav-section">
        <div class="nav-label">AI Operations</div>
        <button class="nav-btn ${state.tab==='workbench'?'active':''}" onclick="setTab('workbench')">
          <span class="left">⚡ Approval Workbench</span>
          <span class="badge ${pending>0?'badge-warn':''}">${pending}</span>
        </button>
        <button class="nav-btn ${state.tab==='followups'?'active':''}" onclick="setTab('followups')">
          <span class="left">🔀 Follow-Up Engine</span>
          <span class="badge">5 steps</span>
        </button>
      </div>
      <div class="nav-section">
        <div class="nav-label">Channels & Deals</div>
        <button class="nav-btn ${state.tab==='inbox'?'active':''}" onclick="setTab('inbox')">
          <span class="left">💬 WhatsApp / Slack</span>
          <span class="badge">${state.leads.length}</span>
        </button>
        <button class="nav-btn ${state.tab==='pipeline'?'active':''}" onclick="setTab('pipeline')">
          <span class="left">📊 Sales Pipeline</span>
          <span class="badge">$69.5k</span>
        </button>
      </div>
      <div class="sidebar-footer">
        <div class="pill-live">Sandbox Interactive</div>
        <div style="margin-top:8px;">Tenant: <strong>US Agency Demo</strong></div>
        <div>Stack: SQL + Approval Gate + WhatsApp/Slack</div>
      </div>
    </aside>

    <main class="main">
      <header class="topbar">
        <div class="topbar-title">
          <span>${tabTitles[state.tab]}</span>
          <span class="chip green">Zero-Key Static Demo</span>
        </div>
        <div class="topbar-actions">
          <button class="btn btn-primary btn-sm" onclick="playDemoScript()">▶ Play 30s Demo Script</button>
          <button class="btn btn-sm ${state.outboundPaused?'btn-danger':''}" onclick="togglePause()">
            ${state.outboundPaused ? 'Resume Outbound' : 'Pause Outbound'}
          </button>
          <button class="btn btn-sm" onclick="resetDemo()">Reset Seed Data</button>
        </div>
      </header>

      <div class="content">
        ${state.tab === 'workbench' ? renderWorkbench() : ''}
        ${state.tab === 'inbox' ? renderInbox() : ''}
        ${state.tab === 'pipeline' ? renderPipeline() : ''}
        ${state.tab === 'followups' ? renderFollowups() : ''}

        <div class="demo-disclaimer">
          <span><strong>Self-Built Interactive Demo</strong> · Uses fictional US B2B agency seed data with client-side state. No external API keys or live customer data required.</span>
          <span>Architecture: Single SQL Truth · Confirmed Memory Layer · Human-in-the-Loop Dispatch</span>
        </div>
      </div>
    </main>
    ${state.toast && !state.scriptStep ? `<div class="toast">${state.toast}</div>` : ''}
    ${state.scriptStep ? `
      <div class="script-banner">
        <span class="script-step-pill">LIVE DEMO SCRIPT</span>
        <span class="script-step-text">${state.scriptText}</span>
        <div class="script-dots">
          <span class="script-dot ${state.scriptStep > 1 ? 'done' : 'active'}"></span>
          <span class="script-dot ${state.scriptStep > 2 ? 'done' : state.scriptStep === 2 ? 'active' : ''}"></span>
          <span class="script-dot ${state.scriptStep >= 3 ? 'done' : ''}"></span>
        </div>
      </div>
    ` : ''}
  `;
}

render();
if (new URLSearchParams(window.location.search).get('autoplay') === '1') {
  setTimeout(playDemoScript, 500);
}
