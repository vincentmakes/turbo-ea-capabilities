# Business Capability Governance Model

> **Purpose:** Provide a TOGAF-aligned, industry-neutral definition, decomposition model, and naming convention for Business Capabilities, suitable for adoption in an enterprise architecture governance framework.
>
> **Scope:** Applies to all Business Capabilities recorded in the Enterprise Architecture repository, regardless of business domain, geography, or organisational unit.
>
> **Status:** Reference model — to be adapted and ratified by the Architecture Review Board.

---

## Table of Contents

**Part A — Reference Model** *(what a capability is and how the model is shaped)*

1. [Definition](#1-definition)
2. [What a Business Capability Is Not](#2-what-a-business-capability-is-not)
3. [Capability Levels](#3-capability-levels)
4. [Decomposition Rules](#4-decomposition-rules)
5. [Naming Convention](#5-naming-convention)
6. [Identifier Convention](#6-identifier-convention)
7. [Mandatory Metadata](#7-mandatory-metadata)
8. [Worked Example](#8-worked-example)

**Part B — Operational Governance** *(how changes are proposed, reviewed, and shipped in this repository)*

9. [Operational Governance](#9-operational-governance)
   - 9.1 [Source of Truth](#91-source-of-truth)
   - 9.2 [Roles](#92-roles)
   - 9.3 [How to Propose a Change](#93-how-to-propose-a-change)
   - 9.4 [Lint Rules](#94-lint-rules)
   - 9.5 [Versioning](#95-versioning)
   - 9.6 [Promotion Path](#96-promotion-path)
   - 9.7 [Review Cadence](#97-review-cadence)
   - 9.8 [Reference Frameworks](#98-reference-frameworks)
   - 9.9 [What Does Not Drive Governance](#99-what-does-not-drive-governance)

**Part C — Value Stream Layer** *(end-to-end value delivery, orthogonal to capabilities)*

10. [Value Stream Layer](#10-value-stream-layer)

**Part D — Process Layer** *(how work is done; Cross-Industry BPs generated from BC + VS, industry BPs anchored on domain frameworks)*

11. [Process Layer](#11-process-layer)

**Part E — Cross-Layer Linkage** *(how the three artefacts compose)*

12. [Cross-Layer Linkage](#12-cross-layer-linkage)

**Part F — Macro Capability Layer** *(optional executive navigation overlay above L1)*

13. [Macro Capability Layer](#13-macro-capability-layer)

14. [Glossary](#14-glossary)

---

## Part A — Reference Model

## 1. Definition

A **Business Capability** is a stable, **outcome-oriented** expression of *what* the enterprise is able to do to deliver value — independent of *how* it does it (process), *who* does it (organisation), *when* it does it (value stream), or *with what* it does it (applications, technology, data).

Building on TOGAF — which defines a capability as "an ability that an organization, person, or system possesses" and frames Business Capabilities as a core building block of the Business Architecture in ADM Phase B and the Content Metamodel — a governance-grade definition adds the following constraints:

> A Business Capability is a **uniquely named, stable, mutually exclusive and collectively exhaustive (MECE)** unit of business ability, expressed as a **noun phrase**, that:
>
> - describes an **outcome the business must be able to deliver**, not an activity it performs;
> - is **decoupled** from organisational structure, value streams, processes, applications, and technology;
> - has a **single accountable business owner** at the enterprise level;
> - can be **assessed** along defined dimensions (maturity, performance, strategic importance, investment, health);
> - exists at a **defined level** in the capability hierarchy, with parent/child relationships that are strictly compositional ("is-part-of"), never sequential or causal.

A Business Capability answers the question **"What must the enterprise be able to do?"** — never "How is it done?", "Who does it?", "When?", or "Where?".

---

## 2. What a Business Capability Is Not

| It is not… | Because… | Belongs in… |
|---|---|---|
| A **process** | Capabilities are stable; processes describe *how* and change frequently | Process model |
| A **value stream** or **business context** (e.g. Order-to-Cash, Procure-to-Pay, Hire-to-Retire) | These describe an end-to-end *flow* that exercises multiple capabilities in sequence | Value stream / business context model |
| A **function** or **department** | Capabilities cut across the org chart; one capability may be exercised by many functions and vice versa | Organisation model |
| An **application** or **service** | Applications *enable* capabilities; one capability may be supported by many applications | Application architecture |
| A **project** or **initiative** | Initiatives *change* capabilities — they are not capabilities themselves | Portfolio / roadmap |
| A **KPI** | KPIs *measure* capability performance; they are attributes, not capabilities | Performance model |
| A **role** or **skill** | Roles and skills are *resources* a capability draws on | Workforce / competency model |

> **Note on Business Context.** Names such as *Order-to-Cash*, *Procure-to-Pay*, *Idea-to-Market*, *Hire-to-Retire* are **business contexts** (end-to-end value streams). They are not Business Capabilities and must not appear in the capability hierarchy. They are modelled in a separate, orthogonal artefact and *linked* to the capabilities they exercise.

---

## 3. Capability Levels

Every node in the hierarchy is a **Business Capability**. There are no separate concepts such as "Domain", "Area", or "Group" inside the capability hierarchy — non-capability tree nodes are categorisation conveniences, not capabilities, and introduce naming ambiguity. (A *Macro Capability* artefact — see [Part F](#13-macro-capability-layer) — exists as a separate, orthogonal navigation overlay above L1 for the case where the L1 count is too large for unaided executive consumption. It does **not** enter this hierarchy.)

Levels are simply **decomposition depths** of a single concept.

| Level | Type | Purpose | Typical count | Owner profile | Primary governance use |
|---|---|---|---|---|---|
| **L1** | Business Capability | Top-level enterprise capability — broadest ability the enterprise must possess | 10–20 | Executive (C-level / SVP) | Strategic narrative, board-level capability heatmap |
| **L2** | Business Capability | First decomposition — meaningful, owned, assessable unit | 50–150 | Business VP / Function Head | Investment portfolio, strategic themes, roadmap anchoring |
| **L3** | Business Capability | Detailed decomposition — the **core working level** of EA governance, used for application mapping, sourcing decisions, and rationalisation | 200–600 | Director / Head of (delegated SME) | Application-to-capability mapping, build/buy/partner decisions |
| **L4** *(optional)* | Business Capability | Operational granularity — used sparingly, only where L3 is too coarse for a specific decision (e.g. regulated processes, deeply technical operations) | Sparse, on-demand | Subject Matter Expert | Vendor selection, specific solution architecture |

### 3.1 Type vs. Level

- The **type** is always *Business Capability* — at every level.
- The **level** (L1, L2, L3, L4) indicates decomposition depth, not a different kind of object.
- This keeps the model homogeneous, simplifies metadata schemas, and prevents the re-introduction of artificial layers.

---

## 4. Decomposition Rules

The following rules are governance-enforced and apply at every level of the hierarchy.

1. **MECE within a parent.** Children of any node must be Mutually Exclusive and Collectively Exhaustive *relative to that parent*.
2. **Strictly compositional.** A child is *part of* the parent. It is never a step, a phase, a variant, or a use case of the parent.
3. **Single parent.** A capability has exactly one parent. If multi-use is needed, model it as a *shared service* relationship, not a multi-parent edge in the hierarchy.
4. **Stop decomposing** when further breakdown would:
   - start describing *how* (process, activity, procedure);
   - duplicate another branch;
   - no longer add governance value (no distinct owner, no distinct application footprint, no distinct decision to be made).
5. **Symmetry is not required.** One branch may go four levels deep while another stops at L2. Do not force balance.
6. **Maximum depth = L4.** If L5 feels necessary, the model has slipped into process territory — push it into the process layer (`BP-` ids; see [Part D](#11-process-layer)) rather than extending the capability tree.

---

## 5. Naming Convention

### 5.1 Core rule

**Names are noun phrases. Always. At every level.**

A noun phrase names a *thing* — an ability, a discipline, an outcome. It does not describe an action.

### 5.2 Linguistic rules

| Rule | Specification | Example |
|---|---|---|
| **Part of speech** | Noun or noun phrase only. **No verbs. No verbal phrases.** | ✅ *Customer Order Management* &nbsp;&nbsp; ❌ *Manage Customer Orders* |
| **Verb-derived nouns** | Nominalised forms (*Management*, *Planning*, *Acquisition*, *Inspection*) are nouns and are acceptable | ✅ *Production Planning*, *Capacity Planning* |
| **Bare gerunds** | Acceptable **only** when the gerund has become an established discipline noun (e.g. *Marketing*, *Engineering*, *Accounting*, *Manufacturing*). Gerunds taking an object are forbidden | ✅ *Marketing Management* &nbsp;&nbsp; ❌ *Producing Spare Parts* |
| **Default form for top-level capabilities** | Prefer *X Management* or *X Operations* to remove ambiguity | ✅ *Production Management* &nbsp;&nbsp; ⚠️ *Production* (ambiguous) |
| **Length** | 2–5 words. Short and unambiguous | ✅ *Spare Parts Pricing* &nbsp;&nbsp; ❌ *Pricing of Spare Parts and Aftermarket Components for Service Contracts* |
| **Casing** | Title Case | *Demand Forecasting* |
| **Articles** | No definite or indefinite articles ("the", "a", "an") | ❌ *The Demand Forecasting* |
| **Acronyms** | Spell out unless universally understood (e.g. *HR*, *IT*) | *Enterprise Resource Planning Operations*, not *ERP Ops* |
| **Vendor / product names** | Forbidden | ❌ *SAP Master Data* &nbsp;&nbsp; ✅ *Master Data Management* |
| **Organisation / location names** | Forbidden | ❌ *EMEA Sales Planning* &nbsp;&nbsp; ✅ *Sales Planning* |
| **Value stream / business context names** | Forbidden — these are not capabilities | ❌ *Order-to-Cash* &nbsp;&nbsp; ✅ *Customer Order Management* |
| **Plurals** | Singular for the capability itself; plural only when the noun is inherently plural | *Order Management* (not *Orders Management*); *Human Resources* is acceptable |
| **Language** | One canonical language (typically English) for the model; localised labels stored as attributes |  |
| **Uniqueness** | Name must be unique within the parent; the full path (L1 > L2 > L3 …) must be globally unique |  |

### 5.3 Anti-patterns to reject in review

- Names containing verbs (*Manage*, *Process*, *Handle*, *Perform*, *Execute*, *Deliver*).
- Verbal phrases or gerunds with objects (*Producing Spare Parts*, *Selling to Customers*).
- Names referencing a tool, vendor, system, or technology.
- Names referencing an organisational unit, geography, or business unit.
- Names that read as a process step (*Initial …*, *Final …*, *Step 1 — …*).
- Names representing value streams or end-to-end flows (*Order-to-Cash*, *Procure-to-Pay*).
- Names duplicating another branch (sign of poor MECE).
- Names longer than 5 words (sign of compound concepts that should be split).

### 5.4 Test for compliance

Apply these three tests before accepting a name:

1. **Noun test.** Insert the name into the sentence: *"The enterprise has \_\_\_."* If it reads naturally as a thing the enterprise possesses, it is a noun phrase. If it implies an action, it fails.
2. **Independence test.** Could a different organisation, using different processes, different applications, and different vendors, also have this capability? If not, the name is contaminated by *how*, *who*, or *with what*.
3. **Stability test.** Will this name still make sense in five years if the organisation reorganises and replaces its application landscape? If not, it is too coupled to the current state.

---

## 6. Identifier Convention

Use a **stable numeric identifier** alongside the name. Names may be refined over time; identifiers are immutable once published.

### 6.1 Format

```
BC-<L1>.<L2>[.<L3>][.<L4>]
```

### 6.2 Examples

| Identifier | Level | Name |
|---|---|---|
| `BC-3` | L1 | Customer Management |
| `BC-3.2` | L2 | Customer Order Management |
| `BC-3.2.4` | L3 | Order Capture |
| `BC-3.2.4.1` | L4 | Standard Order Capture |

### 6.3 Numbering rules

- Numbering is **sparse and non-sequential**. Leave gaps (10, 20, 30, …) so future insertions do not force renumbering.
- Once retired, an identifier is **never reused**.
- Identifiers are independent of display order; sorting is by ID, but presentation may follow business logic.

---

## 7. Mandatory Metadata

For a capability to be considered *governed* and accepted into the EA repository, each **L2 capability** must carry the following attributes. **L1** capabilities require the same metadata at a higher level of abstraction. **L3** and **L4** capabilities inherit ownership from their L2 parent unless otherwise specified.

### 7.1 Identification

- **Identifier** (immutable)
- **Name**
- **Level** (L1 – L4)
- **Parent identifier**

### 7.2 Description

- **Definition** — 1 to 3 sentences, outcome-oriented, business language.
- **In-scope examples** — short list of concrete outcomes covered.
- **Out-of-scope examples** — short list of concrete outcomes *not* covered (clarifies MECE boundaries).

### 7.3 Ownership

- **Capability Owner** — named role (not a person), with current incumbent recorded separately.
- **Delegated SME** *(optional)* — for L3 / L4.

### 7.4 Assessment

- **Strategic Importance** — Core / Differentiating / Commodity (or equivalent scale).
- **Maturity** — CMMI 1–5, or a four-level custom scale (e.g. Initial / Repeatable / Defined / Optimised).
- **Health / Performance** — RAG status, with linked KPIs.

### 7.5 Lifecycle

- **Status** — Proposed / Active / Deprecated / Retired.
- **Effective date** — when the current version became active.
- **Last reviewed date**.
- **Next review date**.

### 7.6 Relationships

- **Linked business contexts / value streams** (e.g. which contexts exercise this capability).
- **Linked applications** (via the EA repository).
- **Linked information objects** *(optional)*.
- **Linked organisational units** *(optional, advisory only — does not drive structure)*.

### 7.7 Industry classification

Each capability carries an **Industry** tag indicating where the capability applies. The tag follows three patterns:

- **`Cross-Industry`** — reserved for capabilities universal to virtually all enterprises (e.g. Financial Management, HR Management, Procurement Management). Use this *only* for genuinely universal capabilities.
- **`<Single Industry>`** — for capabilities specific to one industry (e.g. `Banking & Capital Markets` for AML Transaction Monitoring; `Pharmaceuticals & Life Sciences` for Pharmacovigilance).
- **`<Industry 1>; <Industry 2>; ...`** — semicolon-separated for capabilities genuinely shared by 2 or more specific industries but *not* universal. Example: `Manufacturing & Industrial; Engineering Services` for engineering disciplines used in both contexts.

Rules:
- A multi-industry tag is appropriate only when the **same capability scope** is used in each named industry. If the scope differs (e.g. generic Quality Management vs pharma's GMP-specific Pharmaceutical Quality Management), keep them as separate capabilities under their respective industry blocks.
- An L2 capability inherits its parent L1's industry tag unless explicitly overridden. If the L2 has different applicability than its L1, document the override in the description.
- Cross-Industry is **not** an alternative to multi-industry tagging. Cross-Industry means *all*; multi-industry means *some specific subset*. Use multi-industry tagging when only a defined subset of industries shares the capability.
- Tools that filter on Industry must treat the field as a list (split on `;`). The browse UI and the static JSON API both do this; consumers building their own filters should match the same way.

---

## 8. Worked Example

The example below illustrates the conventions applied to a manufacturing-oriented branch. The same rules apply across business domains.

```
BC-2  Production Management                              (L1 Business Capability)
├── BC-2.1  Production Planning                          (L2 Business Capability)
│   ├── BC-2.1.1  Demand-Driven Planning                 (L3 Business Capability)
│   ├── BC-2.1.2  Capacity Planning                      (L3 Business Capability)
│   └── BC-2.1.3  Material Requirements Planning         (L3 Business Capability)
├── BC-2.2  Shop Floor Operations                        (L2 Business Capability)
│   ├── BC-2.2.1  Work Order Management                  (L3 Business Capability)
│   ├── BC-2.2.2  Machine Data Acquisition               (L3 Business Capability)
│   └── BC-2.2.3  Operator Guidance                      (L3 Business Capability)
└── BC-2.3  Quality Management                           (L2 Business Capability)
    ├── BC-2.3.1  Incoming Inspection                    (L3 Business Capability)
    ├── BC-2.3.2  In-Process Quality Control             (L3 Business Capability)
    └── BC-2.3.3  Non-Conformance Management             (L3 Business Capability)
```

**Why this example is conformant:**

- Every node is a noun phrase; no verbs or verbal phrases.
- No vendor, system, or organisational references.
- No business contexts or value stream names (no *Order-to-Cash*, no *Procure-to-Pay*).
- Decomposition is strictly compositional — children are *parts of* parents, not steps in a flow.
- Decomposition stops where the next breakdown would describe *how*.
- Branches are not symmetric — and do not need to be.
- Every node is the same type (*Business Capability*); only the level differs.

---

## Part B — Operational Governance

## 9. Operational Governance

Part A defines *what* a Business Capability is and *how* the model is shaped. Part B defines *how* changes to this catalogue are proposed, reviewed, validated, versioned, and shipped. Every rule below is enforced either by code (lint, CI) or by repository workflow (CODEOWNERS, branch protection).

### 9.1 Source of Truth

The catalogue is **YAML in `catalogue/`**, full stop. Every node, every field, every value lives there.

- The schema in [`schema/capability.schema.json`](schema/capability.schema.json) is authoritative. Lint rejects anything that does not validate against it.
- `dist/api/*.json` and the bundled Python package data are **build artefacts** — never edited by hand and never a source of truth.
- The original `business-capability-catalogue.xlsx` was a one-time seed and has been removed from the repo. It is not part of the workflow. Re-importing from a spreadsheet is not supported. The historical bootstrap script (`scripts/ingest_xlsx.py`) is kept for archaeology only and must not be used to introduce new records.
- Any new capability, value-stream stage, or metadata change **must** be introduced as a YAML edit in a pull request that passes `npm run lint`. There is no other path.

### 9.2 Roles

| Role | Responsibility |
|---|---|
| **Chief Enterprise Architect** | Owns the capability *model* (structure, conventions, integrity). |
| **Capability Owner** | Owns an individual capability — its definition, scope, performance. |
| **Architecture Review Board (ARB)** | Approves changes to the capability model. |
| **EA Repository Steward** | Maintains the capability model in the tool of record. |

### 9.3 How to Propose a Change

Adding, renaming, splitting, merging, or retiring a capability follows a lightweight RFC process backed by a YAML pull request:

1. **Proposal** — submitted by any architect or capability owner, including rationale, impact on existing artefacts (applications, projects, KPIs), and proposed effective date.
2. **Review** — Architecture Review Board reviews against this governance model.
3. **Decision** — Approve / Reject / Defer, with documented rationale.
4. **Implementation** — branch off `main`, edit the relevant `catalogue/L1-*.yaml` (or `catalogue/_value-streams.yaml` for value-stream links), or use the helper CLIs:
   ```bash
   npm run cap:add        -- --parent BC-100.10 --name "Forecast Reconciliation"
   npm run cap:mv         -- --id BC-300.10 --new-parent BC-100.10
   npm run cap:deprecate  -- --id BC-300.10 --successor BC-100.10 --reason "Merged"
   ```
   Run `npm run lint` locally; CI runs the same checks on every PR. Lint enforces the schema and every rule in §9.4 — a failing lint is a hard block on merge.
5. **Review & merge** — open the PR. `CODEOWNERS` for the L1 file you touched is auto-requested for review. On merge to `main`, the Cloudflare Pages site redeploys.
6. **Release** — on a `v*` git tag, the Python package publishes to PyPI.
7. **Communication** — material changes are published in the EA change log.

### 9.4 Lint Rules

The catalogue is the source of truth and must remain machine-checkable. `scripts/lint.ts` enforces:

| Check | Rule |
| --- | --- |
| YAML | All files parse as YAML 1.2 strict. |
| Schema | Every node validates against `schema/capability.schema.json`. |
| Id pattern | `^BC-\d+(\.\d+){0,3}$` — matches §6. |
| Levels | `level` equals tree depth (root = 1). |
| Hierarchy | Each child id extends its parent id (`BC-2.1` under `BC-2`, `BC-2.1.3` under `BC-2.1`). |
| Sort order | Siblings sorted ascending by id (deterministic diffs). |
| Uniqueness | No id appears in more than one place. |
| Successors | `successor_id` resolves to an existing node. |
| Deprecation | `deprecated: true` requires a `deprecation_reason`. |
| Index | Every catalogue file is registered in `catalogue/_index.yaml`. |
| L1 slugs | `name` slugs across L1 files do not collide. |

### 9.5 Versioning

Two independent version numbers ship in `version.json`:

- **`catalogue_version`** — semver tag on `main`. Bump:
  - **MAJOR** for structural changes (L1 reshuffle, breaking renames, level-definition changes).
  - **MINOR** for additions of new capabilities.
  - **PATCH** for description tweaks, typo fixes, metadata refinements.

- **`schema_version`** — integer that bumps **only** when the field set or value semantics change in a non-additive way. Pinned in the Python package as `SCHEMA_VERSION`.

The two are independent: `catalogue_version` 1.4.2 and 1.5.0 can both have `schema_version` 1. Consumers pin the schema, not the catalogue version.

### 9.6 Promotion Path

| Branch | Effect |
| --- | --- |
| Feature branch / PR | CI lint runs; CF Pages preview URL deploys. |
| Merge to `main` | CF Pages production redeploys. |
| Tag `vX.Y.Z` on `main` | Python package builds and publishes to PyPI. |

### 9.7 Review Cadence

- Each **L2 capability** is reviewed at least **annually** by its owner.
- The **full model** is reviewed every **2 to 3 years** to avoid drift.
- Reviews are tracked via the *Last reviewed* and *Next review* metadata fields.

### 9.8 Reference Frameworks

Where an industry reference framework exists, anchor the upper levels (L1 / L2) to it, and diverge below that — where the enterprise's differentiation lives. The catalogue in this repository was built using the references below.

**Cross-industry — process and management**

- **APQC Process Classification Framework** — cross-industry process taxonomy.
- **TOGAF** — enterprise architecture method and content metamodel.
- **DAMA-DMBOK** — data management body of knowledge.
- **ITIL** — IT service management.
- **TBM** — Technology Business Management for IT financial transparency.
- **PRINCE2 / PMI PMBOK** — project and programme management.
- **ADKAR / Prosci** — organisational change management.
- **Three Horizons / stage-gate** — innovation portfolio governance.
- **TRL (Technology Readiness Levels)** — R&D maturation.

**Cross-industry — risk, security, quality, sustainability**

- **NIST Cybersecurity Framework, ISO 27001** — cybersecurity management.
- **ISO 9001** — quality management.
- **ISO 14001 / ISO 45001** — environmental and occupational H&S management.
- **ISO 22301** — business continuity.
- **ISO 55000** — asset management.
- **GHG Protocol, TCFD, ESRS / CSRD, IFRS S1-S2, GRI** — sustainability and climate disclosure.
- **OECD Transfer Pricing Guidelines, BEPS** — tax.
- **IFRS 16 / ASC 842** — lease accounting.
- **FCPA, UK Bribery Act** — anti-bribery and corruption.
- **GDPR** and equivalents — privacy and data protection.

**Manufacturing & engineering services**

- **ISA-95** — manufacturing operations and OT/IT integration.
- **RCM, FMEA, FTA** — reliability and maintenance engineering.
- **Lean / Six Sigma / Kaizen** — continuous improvement.
- **AACE International cost estimation classes** — engineering cost estimation.
- **ISO 19650** — BIM information management.
- **IEC 61511** — safety instrumented systems.
- **HAZOP / HAZID** — process hazard reviews.

**Agriculture & Food Production**

- **GLOBALG.A.P. (IFA, Aquaculture, Livestock, Chain of Custody)** — farm-level good agricultural practice and chain-of-custody certification.
- **HACCP, Codex Alimentarius, ISO 22000, FSSC 22000, BRCGS, SQF, IFS Food** — food-safety management systems used across farm-to-fork operations.
- **AgGateway (ADAPT, SPADE, MAGIE)** — agricultural data and electronic-business interchange standards.
- **GS1 standards (GTIN, GLN, SSCC, EPCIS)** — global identification and event-based traceability for agri-food products.
- **ISO 11783 (ISOBUS) and AEF (Agricultural Industry Electronics Foundation)** — agricultural machinery, implement, and farm-management-system data interchange.
- **USDA NOP (7 CFR 205), EU Organic Regulation 2018/848, JAS Organic** — organic production certification regimes.
- **FAO/WHO Codex Alimentarius MRLs, EU Regulation 1107/2009, US EPA FIFRA** — pesticide authorisation and maximum-residue-limit regimes.
- **UPOV Convention, OECD Seed Schemes, ISTA Rules** — plant breeders' rights, international certified seed schemes, and seed testing.
- **WOAH (OIE) Terrestrial and Aquatic Animal Health Codes** — international animal-health, zoonosis, and disease-reporting standards.
- **ICAR (International Committee for Animal Recording)** — livestock identification and performance-recording standards.
- **EU Bovine Identification Regulation 1760/2000, USDA Animal Disease Traceability (9 CFR 86), EU TRACES NT** — livestock identification, movement, and cross-border health certification.
- **ASC, BAP, MSC, FAO Code of Conduct for Responsible Fisheries** — aquaculture and fisheries responsibility and certification.
- **4R Nutrient Stewardship (IFA / IPNI), FAO IPM Guidelines** — fertilizer and integrated-pest-management practices.
- **SAI Platform FSA, LEAF Marque, Regenagri, Cool Farm Tool, FAO LEAP** — sustainable agriculture, regenerative-farming, and environmental-footprint frameworks.
- **Verra VM0042 / VM0017, Gold Standard SDG Impact, ISO 14064-2** — agricultural and soil-carbon greenhouse-gas quantification programmes.
- **GAFTA, FOSFA, NGFA standard forms; ICE / CME / Euronext softs contracts** — international grains, oilseeds, and softs trade contracts and futures references.
- **EU Common Agricultural Policy (CAP) Strategic Plans; USDA Farm Bill conservation programmes (NRCS EQIP, CSP, ACEP)** — agricultural policy, farm payments, and conservation programmes.
- **EU Council Directive 98/58/EC and species-specific welfare directives, FARM Animal Welfare Audit, RSPCA Assured, WOAH animal-welfare standards** — farm-animal-welfare regulation and assurance.
- **FSIS HIMP / NHIS, EU Regulation 853/2004 (Annex III)** — meat and poultry inspection at slaughter and primary processing.

**Air Traffic Control**

- **ICAO Annexes 3, 10, 11, 12, 13, 15, 19** — meteorology, aeronautical telecoms, ATS, SAR, accident investigation, AIM, safety management.
- **EUROCONTROL ATFCM, AIRAC, SES/PRB performance scheme** — flow management, AIM cycle, performance.
- **PBN (RNAV/RNP), SWIM, AIXM** — performance-based navigation, system-wide information management, AIM data.
- **COSPAS-SARSAT** — emergency beacon coordination.

**Artificial Intelligence Services**

- **ISO/IEC 22989:2022, ISO/IEC 23053:2022, ISO/IEC 5338:2023** — AI concepts and terminology, framework for AI systems using machine learning, and AI system life-cycle processes (capability and process anchor).
- **ISO/IEC 42001:2023** — AI management system requirements for organisations that develop, provide, or use AI systems.
- **ISO/IEC 42005:2025, ISO/IEC 42006:2025** — AI system impact assessment; requirements for bodies auditing and certifying AI management systems.
- **ISO/IEC 23894:2023, NIST AI RMF 1.0 (NIST AI 100-1), NIST AI 600-1 Generative AI Profile** — AI risk management.
- **ISO/IEC 5259 series, ISO/IEC 8183:2023** — data quality for analytics and machine learning; data life-cycle framework for AI.
- **ISO/IEC 25059:2023, ISO/IEC TS 4213:2022, ISO/IEC TR 24027:2021, ISO/IEC 24029-2:2023** — AI system quality model, machine-learning classification performance, bias in AI systems, and robustness of neural networks.
- **ISO/IEC 12792:2025** — transparency taxonomy of AI systems.
- **ISO/IEC 27090, NIST AI 100-2 E2025, MITRE ATLAS, OWASP Top 10 for LLM Applications (2025), CSA AI Controls Matrix (AICM), NIST SP 800-218A** — AI-specific security threats, adversarial machine learning, AI controls, and secure development of generative and dual-use foundation models.
- **EU AI Act (Regulation (EU) 2024/1689) as amended by the Digital Omnibus on AI (Regulation (EU) 2026/1744); General-Purpose AI Code of Practice (2025); Commission template for the public summary of training content** — principal AI regulatory regime, including general-purpose AI model obligations, transparency obligations, and high-risk AI system requirements.
- **California SB 53 (Transparency in Frontier Artificial Intelligence Act), New York RAISE Act** — frontier-developer safety frameworks, transparency reporting, and critical safety-incident reporting.
- **Republic of Korea AI Basic Act (in force 22 January 2026); China Interim Measures for the Administration of Generative AI Services, Measures for Labelling AI-Generated Synthetic Content, and GB 45438-2025** — national AI-provider regimes outside the EU and US.
- **Council of Europe Framework Convention on AI (CETS No. 225), OECD AI Principles, G7 Hiroshima Process International Code of Conduct for Organizations Developing Advanced AI Systems, OECD Hiroshima AI Process Reporting Framework** — international principles and voluntary provider reporting.
- **EU DSM Copyright Directive (EU) 2019/790 Article 4, RFC 9309 (Robots Exclusion Protocol)** — text-and-data-mining rights reservation and crawler opt-out for training content.
- **C2PA Content Credentials technical specification** — provenance and disclosure of AI-generated media.
- **SPDX 3.0 AI and Dataset profiles, CycloneDX (ECMA-424) machine-learning BOM, ONNX** — AI and dataset bills of materials and model interchange format.
- **MLCommons benchmarks (MLPerf, AILuminate)** — standard performance and AI safety benchmarks.
- **ISO/IEC 22237 series, Commission Delegated Regulation (EU) 2024/1364 under the Energy Efficiency Directive (EU) 2023/1791** — data-centre facilities and infrastructure; data-centre energy-performance reporting for AI compute.

**Automotive & Mobility**

- **IATF 16949 (with ISO 9001)** — automotive QMS for OEMs and tier suppliers.
- **VDA 6.x series, VDA QMC, MMOG/LE** — German automotive process audit, quality management standards, and logistics assessment.
- **AIAG core tools (APQP, PPAP, FMEA, MSA, SPC, 8D), AIAG CQI assessments** — North American automotive quality core tools and special-process audits.
- **ISO 26262** — functional safety for road vehicles.
- **ISO/SAE 21434** — automotive cybersecurity engineering.
- **ISO 21448 (SOTIF)** — safety of the intended functionality for ADAS / automated driving.
- **Automotive SPICE (A-SPICE)** — automotive software development process assessment.
- **AUTOSAR (Classic, Adaptive)** — automotive software architecture standard.
- **UNECE WP.29 1958 / 1998 Agreements (UN Regulations and GTRs — including UN R10 EMC, UN R13/R13H braking, UN R155 cybersecurity, UN R156 software updates, UN R157 ALKS)** — international vehicle regulation harmonisation.
- **EU Type-Approval Framework (Reg (EU) 2018/858), FMVSS (49 CFR 571), CCC (China), KS (Korea), MLIT-Japan** — regional vehicle type-approval and motor-vehicle safety standards.
- **WLTP / WLTC, RDE, EPA Tier 3 / CARB LEV-IV, China 6, Euro 6/7** — vehicle emissions and fuel-economy test cycles.
- **CAFE / EU CO2 fleet standards** — corporate fleet fuel-economy and CO2 obligations.
- **Euro NCAP, IIHS, NHTSA NCAP, ANCAP, C-NCAP, JNCAP, Latin NCAP** — consumer crash-safety rating programmes.
- **SAE J3016 (driving automation levels), SAE J1939 (heavy-duty CAN), SAE J2735 / J2945 (V2X), SAE J1772 (AC charging), SAE J3400 (NACS)** — automotive engineering and connectivity standards.
- **ISO 15118 (V2G communication), ISO 11898 (CAN), ISO 14229 (UDS diagnostics)** — vehicle communication standards.
- **CCS, CHAdeMO, GB/T, Tesla NACS** — EV charging connector standards.
- **OCPP, OCPI, OpenADR** — EV charging operator, roaming, and demand-response protocols.
- **IMDS / GADSL** — automotive material data system and global automotive declarable substance list.
- **ELV Directive 2000/53/EC, EU Battery Regulation 2023/1542, REACH, RoHS** — substance, battery, and end-of-life regulation.
- **Catena-X (CDX)** — automotive supply-chain data ecosystem.
- **TISAX (ENX)** — automotive supply-chain information security assessment exchange.
- **GTFS / GTFS-Realtime / GBFS, MaaS Alliance specifications, MDS (Mobility Data Specification)** — public-mobility and shared-mobility data interchange.
- **EU Motor Vehicle Block Exemption (Reg 461/2010 and successor), NADA / VDIK retail standards** — franchised dealer network and aftersales rules.
- **Magnuson-Moss Warranty Act, EU Consumer Sales Directive 2019/771** — vehicle warranty and consumer rights.
- **NHTSA recall regulations (49 CFR 573 / 577), Reg (EU) 2018/858 Chapter XI, KMVSS recall regime** — vehicle safety recall regimes.

**Banking & capital markets**

- **BIAN service domains** — banking capability anchor.
- **Basel III** — capital, LCR, NSFR, IRRBB, FRTB.
- **IFRS 9** — expected credit loss.
- **SR 11-7 / TRIM** — model risk management.
- **ISO 20022, SWIFT GPI** — payment messaging.
- **UCP 600, ISP98, URC 522** — trade finance rules.
- **MiFID II / MiFIR, EMIR, CSDR, SFTR** — market structure, derivatives, settlement, securities financing.
- **FATF recommendations** — AML/CFT.

**Chemicals**

- **REACH (EC 1907/2006)** — EU registration, evaluation, authorisation, and restriction of chemicals.
- **CLP Regulation (EC 1272/2008)** — EU classification, labelling, and packaging of substances and mixtures.
- **TSCA (15 USC 2601), TSCA Inventory, EPA Significant New Use Rules (SNUR)** — US toxic substances control and inventory management.
- **UN GHS (Globally Harmonised System of Classification and Labelling of Chemicals)** — international hazard classification and labelling.
- **K-REACH, China MEE Order 12 (new chemical substance notification), Turkey KKDIK, UK REACH** — national chemical inventory and notification regimes.
- **Stockholm Convention on POPs, Rotterdam Convention (PIC), Minamata Convention on Mercury** — international chemicals treaties.
- **Chemical Weapons Convention (CWC) and OPCW Schedules 1-3** — chemical weapons treaty and dual-use precursor controls.
- **Responsible Care (ICCA Global Charter)** — chemical industry health, safety, environment, and security self-regulation framework.
- **CCPS Risk-Based Process Safety (RBPS) — AIChE Center for Chemical Process Safety** — process safety management framework for chemical and petrochemical operations.
- **OSHA PSM (29 CFR 1910.119), EPA RMP (40 CFR 68), Seveso III Directive (2012/18/EU)** — process safety and major-accident hazard regulation.
- **IEC 61508 / IEC 61511** — functional safety and safety instrumented systems for the process industries.
- **NFPA 30, NFPA 70, NFPA 654, NFPA 704** — flammable liquids, electrical, combustible dust, and hazard-identification standards.
- **ASME Section VIII, ASME B31.3, API 510 / 570 / 653** — pressure vessel, process piping, and storage tank inspection standards.
- **HAZOP, HAZID, LOPA, Bow-Tie analysis** — process hazard review and barrier-analysis methods.
- **Cefic SQAS, Together for Sustainability (TfS)** — chemical industry supplier HSES and sustainability self-assessment programmes.
- **EFfCI GMP (cosmetic ingredients), IPEC GMP (pharmaceutical excipients), FSSC 22000 Cat I (food-contact chemicals)** — sector-specific GMP regimes for chemicals supplied into regulated downstream markets.
- **CAS Registry Numbers, EC / EINECS Numbers, UN Numbers, IUCLID 6 (ECHA dossier format)** — chemical substance identification and dossier interchange.
- **CIDX / Chem eStandards, GS1 EPCIS for chemical traceability** — chemical industry data interchange and event-based traceability.
- **ADR / RID / IMDG Code / IATA DGR / 49 CFR 100-185** — dangerous goods transport regulation.
- **GHG Protocol, ISCC PLUS (mass balance), ISO 14067 (product carbon footprint), TfS PCF Guideline** — GHG accounting and chemicals-specific product carbon footprint.

**Data & Information Services**

- **FISD (Financial Information Services Division of SIIA) Best Practice Recommendations** — voluntary market-data industry practice on non-display and derived-data use, internal administrative use, units of count and delay intervals, service levels, billing, and audit.
- **W3C ODRL Information Model 2.2** — machine-readable expression of data licence permissions, prohibitions, and duties.
- **ICCR / World Bank General Principles for Credit Reporting (2011) and Assessment Methodology (2013)** — international framework for credit registries, credit bureaus, and commercial credit-reporting companies.
- **US Fair Credit Reporting Act (15 USC 1681 et seq.) and Regulation V (12 CFR 1022); Metro 2 Format (CDIA)** — consumer-reporting accuracy, permissible purpose, consumer disclosure and disputes; standard furnisher data-reporting format.
- **IOSCO Principles for Financial Benchmarks (2013), EU Benchmarks Regulation (EU) 2016/1011 as amended by Regulation (EU) 2025/914, UK Benchmarks Regulation** — benchmark governance, methodology, input data, oversight, and administrator authorisation.
- **MiFID II / MiFIR market-data obligations — ESMA Guidelines on market data (ESMA70-156-4263) and MiFIR review Regulation (EU) 2024/791** — reasonable-commercial-basis pricing, disaggregation, and free delayed data for trading data; consolidated tape providers.
- **Regulation (EU) 2024/3005 on ESG rating activities** — authorisation, independence, transparency, and conduct of ESG rating providers.
- **EU Data Act (Regulation (EU) 2023/2854) and Data Governance Act (Regulation (EU) 2022/868)** — statutory data access, sharing, and switching obligations; data-intermediation services and re-use of protected public-sector data.
- **Open Data Directive (EU) 2019/1024, High-Value Datasets Implementing Regulation (EU) 2023/138, INSPIRE Directive 2007/2/EC** — re-use of public-sector information, mandatory high-value datasets, and spatial data infrastructure.
- **Database Directive 96/9/EC** — copyright and sui generis protection of databases against unauthorised extraction and re-use.
- **ISO 8000 series and ISO/IEC 25012** — data quality concepts, measurement, and data quality model.
- **ISO 19115-1 and ISO 19157-1 (ISO/TC 211); OGC standards (WMS, WFS, OGC API, GeoPackage)** — geographic metadata, geographic data quality, and geospatial service and encoding interfaces.
- **UN-GGIM Integrated Geospatial Information Framework (UN-IGIF)** — governance, policy, data, standards, and partnership pathways for geospatial information ecosystems.
- **WMO Unified Data Policy (Resolution 1 (Cg-Ext(2021))), Manual on WIGOS (WMO-No. 1160), WMO Information System 2.0** — international exchange of core and recommended earth-system data, the integrated observing system, and the publish-subscribe information system.
- **WMO Manual on Codes (WMO-No. 306) — GRIB edition 2 (FM 92) and BUFR edition 4 (FM 94); NetCDF Climate and Forecast (CF) Metadata Conventions** — meteorological, climate, and gridded environmental data formats.
- **ISO 17442 (LEI) and the Global LEI System (GLEIF), ISO 6166 (ISIN), ISO 10383 (MIC), ISO 10962 (CFI), ISO 18774 (FISN), FIGI (OMG; ANSI X9.145)** — legal-entity and financial-instrument identification and classification.
- **FIX Trading Community standards (FIX, FAST, Simple Binary Encoding) and ISO 20022** — financial market-data and reference-data messaging.
- **SDMX (ISO 17369), W3C DCAT Version 3, W3C PROV** — statistical data and metadata exchange, dataset catalogue metadata, and provenance.
- **FAIR Guiding Principles** — findable, accessible, interoperable, and reusable data stewardship.
- **UN Fundamental Principles of Official Statistics (GA resolution 68/261) and European Statistics Code of Practice** — impartiality, professional standards, release practice, and quality of official statistics.

**Oil & Gas**

- **API standards (American Petroleum Institute — Spec 5L line pipe, Spec 6A wellhead, Std 510 pressure-vessel inspection, Std 570 piping inspection, Std 653 tank inspection, RP 14C SAFE, RP 754 process-safety KPIs)** — equipment, well-architecture, pipeline, refining, and process-safety standards.
- **IOGP Reports (e.g. 510 process safety fundamentals, 423 asset integrity, 459 life-saving rules)** — global E&P operator practices.
- **IPIECA / IPIECA-API-IOGP Sustainability Reporting Guidance** — oil & gas sustainability and environmental reporting.
- **OGCI (Oil & Gas Climate Initiative)** — methane and carbon-intensity targets.
- **ISO 29001** — petroleum, petrochemical and natural gas industry-specific QMS.
- **ISO 14224** — equipment reliability and maintenance data collection for petroleum installations.
- **ISO 17776** — major-accident hazards on offshore production installations.
- **IADC standards / IADC Drilling Manual** — drilling contractor practices and well-control.
- **IWCF / IADC WellCAP** — well-control certification.
- **SPE-PRMS (Petroleum Resources Management System) and SEC Reg S-K Subpart 1200** — reserves and resources classification and disclosure.
- **ASME B31.4 / B31.8 / B31G** — liquid and gas pipeline transportation systems and integrity assessment.
- **OSHA PSM (29 CFR 1910.119), EPA RMP (40 CFR 68), Seveso III Directive (2012/18/EU)** — process safety management of highly hazardous chemicals.
- **IEC 61508 / 61511** — functional safety and safety instrumented systems for the process industries.
- **HAZOP / HAZID / LOPA / Bow-Tie** — process hazard review and barrier analysis methods.
- **NORSOK standards** — Norwegian Continental Shelf petroleum standards.
- **DNV-OS / DNV-RP series** — offshore unit and pipeline class rules.
- **MARPOL (IMO), OPA 90, OPRC Convention** — marine pollution prevention and oil-spill preparedness.
- **Energistics standards (WITSML drilling, PRODML production, RESQML reservoir/earth-model)** — upstream data interchange.
- **OSDU (Open Subsurface Data Universe — The Open Group)** — open subsurface data platform.
- **PPDM (Professional Petroleum Data Management Association)** — petroleum data model.
- **JOA model forms (AIPN International JOA, OGUK / OEUK JOA)** — joint operating agreement standard forms.

**Pharmaceuticals & life sciences**

- **ICH guidelines** — E2 (PV), E6 (GCP), E8/E9 (clinical), Q1-Q12 (CMC and quality).
- **ICH eCTD** — regulatory submissions.
- **EU GVP modules, FDA REMS** — pharmacovigilance and risk management.
- **GLP, GCP, GMP, GDP** — non-clinical, clinical, manufacturing, distribution practice.
- **EU GMP Annex 1 (sterile), Annex 16 (QP release)** — sterile manufacturing and batch release.
- **GAMP 5, 21 CFR Part 11** — computerised system validation and electronic records.
- **CDISC SDTM / ADaM** — clinical data standards.
- **DSCSA, EU FMD** — pharmaceutical serialisation and verification.
- **Sunshine Act, EFPIA Disclosure Code** — HCP transparency.
- **GPP3, ICMJE** — publication practice.
- **HTA bodies (NICE, IQWiG, HAS, CADTH)** — health technology assessment.

**Professional Services (Legal, Consulting, Accounting & Audit)**

- **IFAC IESBA Code of Ethics for Professional Accountants** — ethics, independence, and conflict-of-interest framework for accountants and auditors.
- **IAASB International Standards — ISA (auditing), ISQM 1 & 2 (firm and engagement quality management), ISRE, ISAE** — international audit, review, and other assurance engagement standards.
- **AICPA Code of Professional Conduct, AICPA Statements on Auditing Standards (SAS), AICPA SSARS** — US accounting and assurance professional standards.
- **PCAOB Auditing Standards and Sarbanes-Oxley Title II** — US public-company audit and auditor independence.
- **EU Audit Regulation 537/2014 and Directive 2014/56/EU** — public-interest entity audit reform, mandatory firm rotation, prohibited non-audit services.
- **ABA Model Rules of Professional Conduct, IBA International Principles on Conduct for the Legal Profession** — US and international legal professional conduct.
- **SRA Standards and Regulations, Legal Services Act 2007** — UK solicitors and alternative business structure regulation.
- **ISO 20700** — guidelines for management consultancy services.
- **ISO/IEC 17024, ISO/IEC 17021** — competence of personnel certification bodies and management-system audit bodies.
- **MCA Code of Practice (Management Consultancies Association), AMCF Standards of Practice** — management consulting professional practice.
- **FATF Recommendations and EU AMLD (designated non-financial businesses and professions)** — AML obligations on legal, accounting, and consulting firms.
- **OECD Model Tax Convention and OECD Transfer Pricing Guidelines** — tax advisory technical anchors used by tax practices.
- **SPI Research Professional Services Maturity Benchmark** — professional services operational maturity reference.

**Defense & aerospace**

- **DoD 5000 series** — defense acquisition lifecycle.
- **EIA-748** — earned value management systems.
- **FAR / DFARS / CAS** — federal acquisition, defense supplement, cost accounting standards.
- **DoDAF / MoDAF / NAF** — defense architecture frameworks.
- **MIL-HDBK-61** — configuration management.
- **MIL-HDBK-502** — logistic support analysis.
- **S1000D** — technical publication standard.
- **DMSMS** — diminishing manufacturing sources management.
- **ITAR (22 CFR 120-130), EAR (15 CFR 730-774)** — export control of defense and dual-use items.
- **NISPOM (32 CFR 117), CMMC** — industrial security and supply-chain cybersecurity.
- **EKMS / KMI** — cryptographic key management.
- **E.O. 13587, ICD 203** — insider threat and analytic tradecraft standards.
- **Shipley capture management** — bid/proposal practice.

**Digital Assets & Blockchain**

- **MiCA — Markets in Crypto-Assets Regulation (EU) 2023/1114** — EU authorisation of crypto-asset service providers (Art. 3(1)(16) service taxonomy), issuer regimes for asset-referenced, e-money and other crypto-assets, and crypto-asset market-abuse rules.
- **EU Transfer of Funds Regulation (EU) 2023/1113** — originator and beneficiary information accompanying transfers of funds and crypto-assets, including transfers involving self-hosted addresses.
- **FATF Recommendations 15 and 16 and Updated Guidance for a Risk-Based Approach to Virtual Assets and Virtual Asset Service Providers (2021)** — AML/CFT obligations and the Travel Rule for virtual-asset service providers (Recommendation 16 revised June 2025).
- **FSB Global Regulatory Framework for Crypto-Asset Activities (2023)** — high-level recommendations for crypto-asset activities and global stablecoin arrangements.
- **IOSCO Policy Recommendations for Crypto and Digital Asset Markets (2023)** — conflicts of interest, market abuse, custody and client-asset protection, retail distribution and cross-border cooperation.
- **CPMI-IOSCO Application of the PFMI to Stablecoin Arrangements (2022)** — financial-market-infrastructure principles applied to systemically important stablecoin arrangements.
- **BCBS Prudential Treatment of Cryptoasset Exposures (SCO60) and cryptoasset disclosure standard** — bank capital and disclosure requirements for cryptoasset exposures (targeted review in progress).
- **US GENIUS Act (Public Law 119-27, 2025) and OCC implementing rule** — payment-stablecoin issuer licensing, reserves, redemption and custody (OCC rule effective 18 January 2027).
- **NYDFS 23 NYCRR Part 200 (BitLicense)** — New York licensing of virtual-currency business activity.
- **UK FSMA 2000 (Cryptoassets) Regulations 2026 and FCA cryptoasset regime** — UK authorisation and conduct regime for cryptoasset activities (commencing 25 October 2027).
- **Hong Kong Stablecoins Ordinance (2025) and HKMA licensing regime** — licensing and supervision of fiat-referenced stablecoin issuers.
- **EU DORA (Reg 2022/2554)** — digital operational resilience obligations applicable to crypto-asset service providers and token issuers.
- **CryptoCurrency Security Standard (CCSS)** — security requirements for key generation, storage, use and wallet operations in digital-asset custody systems.
- **EEA EthTrust Security Levels Specification (Version 3)** — security certification requirements for smart contracts.
- **ISO 22739:2024, ISO/TS 23635:2022, ISO 23257:2022 (ISO/TC 307)** — blockchain and distributed-ledger vocabulary, governance guidelines and reference architecture.
- **AICPA 2025 Criteria for Stablecoin Reporting (Part I) and Criteria for Controls Supporting Token Operations (Part II)** — stablecoin reserve disclosure and attestation of issuer controls.
- **FASB ASU 2023-08** — fair-value measurement and disclosure of crypto assets.
- **OECD Crypto-Asset Reporting Framework (CARF) and EU DAC8 (Council Directive (EU) 2023/2226)** — tax reporting of crypto-asset transactions by reporting crypto-asset service providers.
- **ISO 24165 Digital Token Identifier (DTI)** — unique identification and reference data for digital tokens.
- **IVMS 101 (interVASP Messaging Standard)** — common data model for Travel Rule originator and beneficiary information.

**Education**

- **1EdTech (formerly IMS Global) — LTI, QTI, OneRoster, Caliper Analytics, Common Cartridge, Open Badges, CASE** — interoperability standards for learning platforms, assessment, rostering, learning analytics, content packaging, digital credentialing, and academic-standards/competency exchange.
- **SCORM, IEEE xAPI, cmi5** — eLearning content packaging and learning-record interoperability.
- **Ed-Fi Data Standard** — K-12 student information system data interoperability.
- **CEDS (Common Education Data Standards)** — US cross-sector education data dictionary and reference model.
- **PESC (Postsecondary Electronic Standards Council)** — US higher-education transcript and admissions data interchange.
- **ISCED (UNESCO International Standard Classification of Education)** — international classification of education programmes and qualifications.
- **EQF (European Qualifications Framework), ECTS, Bologna Process / Diploma Supplement** — European qualification framework, credit accumulation, and degree-recognition framework.
- **W3C Verifiable Credentials Data Model, Open Badges 3.0, Comprehensive Learner Record (CLR)** — digital and verifiable credentialing standards.
- **CHEA, US regional accreditors (HLC, MSCHE, NECHE, NWCCU, SACSCOC, WSCUC), QAA (UK), TEQSA / ASQA (Australia), ENQA / ESG / EQAR (Europe)** — institutional and post-secondary accreditation and external quality assurance.
- **AACSB, EQUIS, AMBA, ABET** — programmatic accreditation for business, management, and engineering / technology programmes.
- **FERPA (20 USC 1232g), COPPA (15 USC 6501-6506), Student Privacy Pledge, GDPR (where applicable)** — student-data privacy regulation.
- **Title IX (20 USC 1681), IDEA (20 USC 1400), Section 504 (29 USC 794), ADA, WCAG 2.x / Section 508** — US student-rights, special-education, and accessibility regimes.
- **IPEDS (US NCES), HESA / JISC (UK), UCAS (UK admissions), Common App (US admissions)** — sector statistics, reporting, and admissions infrastructure.

**Electrical components & equipment**

- **IEC standards portfolio (60034 rotating machinery, 60076 transformers, 60204 machinery electrical, 60364 LV installations, 61439 LV assemblies, 60947 LV switchgear, 61000 EMC, 61508/61511 functional safety)** — international electrotechnical equipment standards.
- **UL standards (UL 489, UL 508A, UL 60947, UL 1741, UL 9540)** — North American product safety certification.
- **CSA Group standards** — Canadian product certification.
- **CE marking framework (Low Voltage Directive 2014/35/EU, EMC Directive 2014/30/EU, ErP / Ecodesign, Machinery Regulation 2023/1230)** — EU placing-on-market regime.
- **CB Scheme (IECEE)** — multilateral product safety certification recognition.
- **IEEE standards (519 harmonics, C57 transformers, 1547 interconnection, 1584 arc flash)** — power systems and grid interface.
- **NEMA standards / NEC (NFPA 70)** — North American electrical equipment ratings and installation code.
- **IECEx / ATEX (Directive 2014/34/EU)** — equipment for explosive atmospheres.
- **IPC standards (IPC-A-610, IPC J-STD-001)** — electronic assembly workmanship and qualification.
- **JEDEC, AEC-Q100 / AEC-Q200** — semiconductor and automotive electronic component qualification.
- **IEC 62443** — industrial automation and control system cybersecurity.
- **IATF 16949, ISO 26262** — automotive QMS and functional safety for electronic systems supplying automotive OEMs.
- **RoHS 2011/65/EU, REACH, WEEE 2012/19/EU, EU Battery Regulation 2023/1542, Dodd-Frank §1502 / EU Conflict Minerals 2017/821** — substance restrictions, end-of-life, and responsible sourcing.

**Gaming & Interactive Entertainment**

- **APQC Process Classification Framework (Cross-Industry), ITIL 4, Google SRE practices, DORA capability model** — no game-specific process or capability framework is published; these cross-industry and software-operations anchors inform the upper levels.
- **International Age Rating Coalition (IARC) and its participating authorities (ESRB, PEGI, USK, ClassInd, Australian Classification Board, GRAC, DGSC, IGRS, GMedia)** — global age and content rating of digitally distributed games, including descriptors for in-game purchases and paid random items.
- **CERO (Computer Entertainment Rating Organization, Japan)** — age rating of games sold in Japan, operated outside the IARC system.
- **Guidelines for the Classification of Computer Games 2023 (Australia, F2023L01424; in force 22 September 2024)** — mandatory minimum M classification for games with in-game purchases linked to chance and R 18+ for simulated gambling.
- **China NPPA online game publication approval and the 2021 NPPA Notice on preventing minors' addiction to online games** — market-entry approval, real-name registration, and play-time limits for minors.
- **South Korea Game Industry Promotion Act — probability disclosure for randomised items (in force 22 March 2024)** — mandatory disclosure of odds for paid probability-based items.
- **Japan Payment Services Act (prepaid payment instruments) and Act against Unjustifiable Premiums and Misleading Representations** — treatment of in-game currency as a prepaid payment instrument and the prohibition of complete-gacha mechanics.
- **EU CPC Network Key Principles on In-Game Virtual Currencies (March 2025); Unfair Commercial Practices Directive 2005/29/EC, Consumer Rights Directive 2011/83/EU, Digital Content Directive (EU) 2019/770** — EU consumer-law expectations for in-game purchases and virtual currencies.
- **EU Digital Fairness Act (Commission proposal, 11 November 2026)** — proposed EU rules on addictive design, dark patterns, and overspending practices in digital services; a proposal, not yet law.
- **UK Principles and Guidance on Paid Loot Boxes (Ukie / DCMS Technical Working Group, July 2023)** — industry-led protections for paid loot boxes.
- **UK Online Safety Act 2023 and Ofcom codes of practice, EU Digital Services Act (Reg (EU) 2022/2065), COPPA (16 CFR Part 312), ICO Age Appropriate Design Code** — online safety of player interaction and protection of children's data.
- **Disruption and Harms in Gaming Framework (Fair Play Alliance / ADL, 2020; now Thriving in Games Group)** — taxonomy of disruptive player behaviour for trust-and-safety programmes.
- **ESIC (Esports Integrity Commission) Integrity Programme — Code of Conduct, Anti-Corruption Code, Anti-Doping Code** — competitive integrity in esports.
- **Platform holder certification requirements (published technical and policy requirements of console, PC, and mobile platform operators)** — conformance criteria for releasing titles and updates on third-party game platforms.
- **Game Accessibility Guidelines, WCAG 2.x, US CVAA advanced communications accessibility rules (47 CFR Part 14)** — accessibility of gameplay and of in-game player communication.
- **ISO 9241-391:2016** — reduction of photosensitive seizure risk from displayed images.
- **ISO/IEC 25010:2023** — software product quality model.
- **IFRS 15 / ASC 606, IAS 38, ASC 985-20** — revenue recognition for virtual items and digital sales, and capitalisation of game development costs.
- **Khronos glTF 2.0 (ISO/IEC 12113:2022), Khronos OpenXR, OpenUSD Core Specification 1.0 (Alliance for OpenUSD)** — 3D asset delivery, XR runtime, and 3D scene interchange standards.
- **PCI DSS** — protection of payment-card data in game and storefront commerce.

**Healthcare Providers**

- **HL7 v2 and HL7 FHIR (R4, R5)** — clinical and administrative healthcare data exchange.
- **SNOMED CT, ICD-10-CM/PCS, ICD-11, LOINC, RxNorm, CPT, HCPCS** — clinical terminologies and procedure / diagnosis coding.
- **IHE profiles (XDS, XCA, PIX/PDQ, ATNA, BPPC)** — interoperability profiles for cross-enterprise document and identity exchange.
- **DICOM** — medical imaging information exchange and storage.
- **The Joint Commission, Joint Commission International, DNV GL NIAHO, HFAP, CARF** — hospital and post-acute accreditation standards.
- **CMS Conditions of Participation (42 CFR 482), Medicare Promoting Interoperability** — US federal participation and meaningful-use requirements.
- **HIPAA Privacy / Security / Breach Notification (45 CFR 160-164), HITECH** — protected health information privacy and security.
- **HITRUST CSF** — common security control framework for healthcare.
- **CMS Star Ratings, MIPS / MACRA, HEDIS (NCQA)** — quality measurement and value-based payment programmes.
- **AHRQ PSIs, CDC NHSN, NDNQI, Leapfrog** — patient safety, infection surveillance, and nursing-sensitive indicators.
- **HIMSS EMRAM / INFRAM / AMAM** — digital and analytics maturity models.
- **ANSI X12N (837 claims, 835 remit, 270/271 eligibility, 276/277 status, 278 authorisation), NCPDP SCRIPT / Telecom** — US healthcare administrative and pharmacy EDI.
- **IEC 80001, FDA QSR (21 CFR 820), MDR (EU 2017/745)** — medical device data integration and provider-side device safety obligations.
- **WHO ICF, ICPC-2** — functional and primary-care classification.

**HVAC & Building Automation Systems**

- **ASHRAE 90.1 / 62.1 / 62.2 / 55 / 188** — energy, ventilation/IAQ, thermal comfort, building water systems risk management.
- **ASHRAE Guideline 36** — high-performance sequences of operation for HVAC systems.
- **ASHRAE 135 (BACnet) / ISO 16484-5** — building automation data communication.
- **ISO 16484 series** — building automation and control systems (BACS).
- **EN 15232** — energy performance of buildings — impact of building automation, control, and building management.
- **ISO 50001** — energy management systems.
- **AHRI / Eurovent certification programmes** — HVAC equipment performance certification (e.g. AHRI 210/240, AHRI 550/590).
- **AMCA, SMACNA, NFPA 90A/90B** — fan and damper performance, ductwork construction, and HVAC installation safety.
- **IEC 60335-2-40 / UL 60335-2-40** — safety of electric heat pumps, air conditioners, and dehumidifiers.
- **F-Gas Regulation (EU 517/2014), Kigali Amendment / Montreal Protocol, EPA Section 608** — fluorinated greenhouse gas regulation and technician handling certification.
- **KNX (ISO/IEC 14543-3), LonWorks (ISO/IEC 14908), Modbus, DALI (IEC 62386), OPC UA** — building control protocols.
- **Project Haystack, Brick Schema** — semantic data tagging for buildings.
- **ASHRAE Guideline 0 / 1.1** — total building commissioning process.
- **IPMVP / ASHRAE Guideline 14** — measurement & verification of energy savings.
- **EU EPBD, LEED, BREEAM, WELL, CIBSE Guides** — building energy regulation, green and wellness certifications, and services engineering guidance.

**Infrastructure**

- **ISO 55000 / 55001 / 55002 (Institute of Asset Management)** — whole-life management of physical infrastructure assets.
- **ISO 19650 series / buildingSMART openBIM / IFC (ISO 16739)** — information management and asset data across the built-asset lifecycle.
- **FIDIC (Red / Yellow / Silver Book) and NEC4 suites** — construction and engineering contract frameworks.
- **AACE International Recommended Practices and PMI Construction Extension** — cost estimation, project controls, and capital-programme management.
- **ISO 45001 and CDM Regulations (Construction Design and Management)** — construction and operational health-and-safety management.
- **Envision (ISI) and CEEQUAL** — sustainability rating and assessment for infrastructure projects.
- **ISO 31000 and ISO 22301** — risk management and business-continuity/resilience.
- **World Bank PPP frameworks and UK IPA / Project 13** — concession structuring and public-private infrastructure delivery.

**Insurance**

- **ACORD (Reference Architecture, ACORD XML, ACORD AL3)** — insurance data and messaging standards.
- **Solvency II (EU Directive 2009/138/EC) and NAIC RBC** — insurance capital adequacy and risk-based supervision.
- **IFRS 17 / IFRS 9 (insurance contracts and financial instruments)** — insurance accounting and disclosure.
- **IAIS Insurance Core Principles (ICPs) and ComFrame** — international supervisory and IAIG standards.
- **ISO 31000** — risk management.
- **Lloyd's Market Standards (ECF, Coverholder Atlas, Delegated Authority)** — London market practice.
- **IDD (EU Directive 2016/97), NAIC Model Laws, and US state insurance regulations** — distribution and conduct.
- **GDPR and HIPAA (where applicable)** — privacy and personal-data protection across underwriting and claims.

**Media, Entertainment & Telecom Content**

- **SMPTE standards (e.g. ST 2067 IMF, ST 377 MXF, ST 2110 IP-based studio, ST 2042 VC-2, RDD 9 AS-02)** — production, mastering, and broadcast media formats and packaging.
- **EBU Technical Recommendations (R 128 loudness, EBU-TT subtitling, EBU Core metadata)** — European broadcast technical standards.
- **DPP (Digital Production Partnership) — AS-11 delivery, DPP Common Metadata** — programme-as-a-package broadcast delivery.
- **ATSC 3.0, DVB, DVB-I, HbbTV** — terrestrial, satellite, cable, hybrid broadcast-broadband, and IPTV broadcast standards.
- **DASH-IF (MPEG-DASH), HLS (RFC 8216), CMAF (ISO/IEC 23000-19), W3C MSE/EME, CENC (ISO/IEC 23001-7)** — adaptive streaming, packaging, and common encryption for OTT delivery.
- **DRM systems (Widevine, FairPlay Streaming, PlayReady)** — content protection on streaming clients and devices.
- **MovieLabs Common Security Architecture for Production (CSAP), MovieLabs 2030 Vision** — production security and software-defined production reference.
- **EIDR (Entertainment Identifier Registry), ISAN (ISO 15706), ISRC (ISO 3901), ISWC (ISO 15707), ISMN (ISO 10957)** — global identifiers for audiovisual works, recordings, musical works, and printed music.
- **DDEX standards (ERN, MWN, MLC, RIN, DSR)** — music supply-chain and royalty messaging.
- **CISAC, BIEM, IFPI, MPA reciprocal agreements** — collective rights management and inter-society reporting.
- **IAB Tech Lab standards (OpenRTB, VAST, VMAP, VPAID, Open Measurement SDK, ads.txt / app-ads.txt, sellers.json, SupplyChain Object, Global Privacy Platform)** — programmatic and digital advertising protocols.
- **TAG (Trustworthy Accountability Group), MRC (Media Rating Council)** — ad fraud, brand safety, and audience-measurement accreditation.
- **Nielsen ONE, BARB, Médiamétrie, Kantar Media currency standards** — cross-platform audience measurement.
- **W3C TTML / TTML2, WebVTT, EBU-TT, IMSC** — timed text and subtitling interchange standards.
- **BBFC, PEGI, ESRB, MPA / CARA, FSK, Eirin classification regimes** — age and content classification.
- **AVMSD (Directive (EU) 2018/1808), Ofcom Broadcasting Code, FCC Title 47 (Parts 73, 76, 79), CRTC Broadcasting Regulations** — broadcast and on-demand audiovisual regulation.
- **EU Digital Services Act (Reg (EU) 2022/2065), NetzDG, COPPA (15 USC 6501-6506), GDPR (where applicable to viewer data)** — platform, online-content, and viewer-privacy regulation.
- **3GPP MBMS / 5G Broadcast (TS 23.246, TS 26.346), MEF Carrier Ethernet for content delivery** — telco-side content multicast and transport reference.

**Mining & Metals**

- **ICMM Mining Principles and Performance Expectations** — global mining sustainability framework adopted by major operators.
- **CRIRSCO international template — JORC (Australasia), SAMREC (South Africa), NI 43-101 (Canada), PERC (Europe), SME (US), CIM Definition Standards, RIC (Russia)** — public reporting of exploration results, mineral resources, and ore reserves.
- **UN Framework Classification for Resources (UNFC)** — international harmonisation of resource and reserve classification.
- **Global Industry Standard on Tailings Management (GISTM) and ICMM Tailings Conformance Protocols** — tailings storage facility safety, lifecycle stewardship, and disclosure.
- **MAC Towards Sustainable Mining (TSM), Copper Mark, IRMA Standard for Responsible Mining, Responsible Jewellery Council Code of Practices, World Gold Council Responsible Gold Mining Principles** — third-party responsible-mining and metals assurance schemes.
- **EITI (Extractive Industries Transparency Initiative)** — payments-to-governments and beneficial-ownership disclosure.
- **OECD Due Diligence Guidance for Responsible Supply Chains of Minerals from Conflict-Affected and High-Risk Areas, Dodd-Frank §1502, EU Conflict Minerals Regulation 2017/821** — minerals supply-chain due diligence.
- **LBMA Responsible Sourcing Programme, RMI Responsible Minerals Assurance Process (RMAP), LME Responsible Sourcing requirements** — exchange and downstream responsible-sourcing programmes.
- **International Cyanide Management Code (ICMI)** — cyanide stewardship for gold and silver mining.
- **EU Mining Waste Directive 2006/21/EC, EU Critical Raw Materials Act (Reg 2024/1252)** — mining-waste and critical-raw-materials regulation.
- **MSHA (30 CFR), Mine Health and Safety Act (South Africa), DGMS rules (India), Australian WHS Mining Regulations** — national mine-safety regulatory regimes.
- **ISO 19434** — mining accident classification.
- **GMG (Global Mining Guidelines Group)** — interoperability and digital-mining technical guidelines.
- **LME, COMEX, SHFE, DCE futures contracts; Platts / Argus / Fastmarkets / Asian Metal price assessments** — metals exchange contracts and reference pricing.
- **IMO International Maritime Solid Bulk Cargoes (IMSBC) Code** — bulk-mineral and concentrate maritime carriage.
- **ASTM A/B-series and EN metal grade standards** — metallurgical product specifications.

**Real Estate**

- **OSCRE International (REIM-XML, oREIM Standards)** — open data standards for commercial real estate transactions, leasing, and operations.
- **RESO (Real Estate Standards Organization) — Data Dictionary, Web API, OUID** — North American residential MLS, brokerage, and listing-data standards.
- **RICS Standards — Red Book Global (Valuation), Black Book (Construction), New Rules of Measurement** — surveying, valuation, and construction professional standards.
- **IPMS (International Property Measurement Standards)** — international building-area measurement.
- **IFRS 16 / IAS 40 / ASC 842 / ASC 970** — lease accounting and investment-property / real-estate development accounting.
- **INREV Guidelines, NCREIF / NCREIF-PREA NFI-ODCE Reporting Standards, EPRA BPR / sBPR** — institutional non-listed and listed real-estate investor reporting and indices.
- **NAREIT, EPRA, GPR / FTSE EPRA Nareit indices** — listed real-estate index methodologies and disclosure conventions.
- **GRESB (Real Estate Assessment, Development Benchmark)** — ESG benchmarking for real-estate funds, portfolios, and development projects.
- **CRREM (Carbon Risk Real Estate Monitor), SBTi Buildings Sector Guidance** — pathway-aligned decarbonisation for real-estate portfolios.
- **LEED, BREEAM, WELL, Fitwel, NABERS, Energy Star Portfolio Manager** — green-building, wellness, and operational-performance certifications for real-estate assets.
- **WiredScore, SmartScore** — building digital connectivity and smart-building rating schemes.
- **buildingSMART openBIM and ISO 16739 (IFC), COBie, ISO 19650** — built-asset data interchange and BIM information management.
- **OmniClass, Uniformat, MasterFormat (CSI)** — construction information classification systems.
- **ISO 41001 / ISO 41011** — facility management management systems and vocabulary.
- **CREFC IRP (CRE Finance Council Investor Reporting Package), CREFC PRP, CMBS pooling and servicing standards** — commercial real-estate debt investor reporting.
- **AIFMD (EU 2011/61/EU), ELTIF Regulation, US Investment Advisers Act** — real-estate fund and adviser regulatory regimes.
- **RESPA (12 USC 2601), TILA-RESPA Integrated Disclosure (TRID), Dodd-Frank Title XIV** — US residential settlement and mortgage-disclosure regimes.
- **Fair Housing Act (42 USC 3601), Equality Act 2010 (UK), Equal Credit Opportunity Act (15 USC 1691)** — fair-housing and anti-discrimination obligations.
- **FinCEN Real Estate GTOs and the FinCEN Residential Real Estate Rule, EU AMLD-5/6, UK Economic Crime (Transparency and Enforcement) Act** — AML/KYC obligations on real-estate transactions and intermediaries.
- **NAR Code of Ethics, NAR MLS Policy, ARELLO, IREM AMO/CPM standards** — North American brokerage and property-management professional standards.
- **USPAP (Uniform Standards of Professional Appraisal Practice), IVS (International Valuation Standards)** — appraisal and valuation professional standards.
- **EPC (EU EPBD, UK MEES Regulations 2015)** — building energy performance certification and minimum energy efficiency standards.
- **International Building Code (ICC IBC, IRC, IEBC), Eurocodes, NBCC (Canada)** — building code anchor references.

**Retail & Consumer Goods**

- **ARTS / NRF Reference Model** — retail data and process taxonomy.
- **GS1 standards (GTIN, GLN, SSCC, GDTI)** — global identification of products, parties, and logistic units.
- **GDSN (Global Data Synchronisation Network) and GS1 GPC** — product master-data exchange and classification.
- **GS1 EPCIS** — event-based traceability for supply-chain visibility.
- **EDI standards (EDIFACT, ANSI X12 — 850 PO, 810 invoice, 856 ASN, 832 catalogue)** — trading-partner messaging.
- **PCI DSS** — payment-card data security at point of sale.
- **VICS CPFR** — collaborative planning, forecasting, and replenishment with trading partners.
- **Consumer Goods Forum (CGF)** — industry collaboration on traceability, safety, and sustainability.
- **BRCGS, SQF, FSSC 22000, IFS Food, ISO 22000** — food-safety management systems and certification standards.
- **OECD Due Diligence Guidance for the Garment & Footwear Sector, WRAP, SA8000** — ethical-sourcing and labour standards relevant to consumer-goods supply chains.

**Software & Technology (SaaS)**

- **SOC 2 (AICPA Trust Services Criteria) and SSAE 18** — service organisation controls and attestations for service providers.
- **ISO/IEC 27001, 27017 (cloud), 27018 (PII in public clouds), 27701 (PIMS)** — information-security and privacy management systems for cloud services.
- **CSA STAR / Cloud Controls Matrix (CCM)** — cloud security assurance and self- or third-party assessment.
- **FedRAMP, NIST SP 800-53, NIST SP 800-171** — US federal cloud authorisation and controlled-information protection.
- **ENISA EUCS, BSI C5 (Germany), IRAP (Australia), MTCS (Singapore), ISMAP (Japan)** — regional cloud security and authorisation regimes.
- **NIST SSDF (SP 800-218), OWASP ASVS / SAMM, BSIMM, SLSA, SBOM standards (SPDX, CycloneDX), CVSS / CWE / CVE / NVD** — secure software development lifecycle and software supply-chain.
- **OpenAPI Specification, AsyncAPI, GraphQL, gRPC, JSON Schema** — API and event interface standards.
- **OAuth 2.0 / 2.1, OpenID Connect, SAML 2.0, SCIM 2.0, FIDO2 / WebAuthn** — identity, authentication, and federation standards.
- **Twelve-Factor App methodology, CNCF reference projects (Kubernetes, OCI, OpenTelemetry), Cloud Native Maturity Model** — cloud-native architecture and operations.
- **DORA Four Keys metrics, SPACE framework, Accelerate / State of DevOps research** — software delivery performance measurement.
- **ASC 606 / IFRS 15** — revenue recognition for subscription contracts.
- **EU Digital Operational Resilience Act (Reg 2022/2554), EU NIS2 Directive (Reg 2022/2555), EU Data Act, EU AI Act** — operational resilience, cybersecurity, data, and AI obligations applicable to SaaS providers.
- **GDPR, UK GDPR, CCPA / CPRA, LGPD, APPI** — privacy regimes routinely covered by SaaS data-processing addenda and sub-processor disclosures.
- **HIPAA, PCI DSS** — sectoral regimes triggered when SaaS handles protected health information or payment-card data.
- **OpenID Shared Signals (CAEP / RISC), GAIA-X** — selected ecosystem standards relevant to enterprise-grade SaaS.

**Telecommunications**

- **TM Forum Frameworx (eTOM, SID, TAM, ODA)** — telecom enterprise process, information, application, and Open Digital Architecture reference.
- **TM Forum Open APIs** — standardised REST APIs for telecom service exposure and partner integration.
- **3GPP technical specifications (Release 15+, 5G/4G core, RAN, IMS)** — mobile network architecture and protocols.
- **ETSI NFV / MANO and ETSI ZSM** — network function virtualisation, orchestration, and zero-touch service management.
- **ITU-T E.800 series** — quality-of-service framework.
- **ITU-T M.3400 (TMN — FCAPS)** — telecommunications management network model.
- **ITU Radio Regulations and national spectrum frameworks (FCC, Ofcom, BNetzA, ACMA)** — spectrum allocation and licensing.
- **GSMA standards (eSIM SGP.21/22, RCS Universal Profile, BA.40 roaming, TS.32 fraud)** — mobile operator interoperability, roaming, and fraud reporting.
- **MEF LSO (Lifecycle Service Orchestration), MEF 3.0** — carrier Ethernet and inter-provider service standards.
- **IETF RFCs (BGP, MPLS, IP, SIP, ENUM RFC 6116)** — internet routing, signalling, and number-to-URI mapping.
- **3GPP TS 33.106 / 33.107 / 33.108 and ETSI TS 102 232 / TS 101 671** — lawful interception requirements and handover interfaces.
- **CALEA (US 47 USC 1001-1010), EU Data Retention frameworks, UK IPA 2016** — national LI and data retention obligations.
- **Universal Service Obligation regimes and emergency-call standards (E911, eCall, 112)** — universal access and emergency services.
- **CTIA, FCC Part 15, RED 2014/53/EU** — device certification and emissions for end-user equipment.

**Travel & Hospitality**

- **OpenTravel Alliance (OTA messaging schemas)** — XML messaging for hotel, air, car, rail, package, and rental shopping/booking transactions.
- **HTNG (Hospitality Technology Next Generation)** — hospitality systems integration standards covering PMS, POS, distribution, and guest-facing technology.
- **AHLA USALI (Uniform System of Accounts for the Lodging Industry)** — lodging financial reporting and operating-statistics standard.
- **HEDNA (Hotel Electronic Distribution Network Association)** — hotel electronic distribution practices and rate-content standards.
- **IATA Resolutions and Recommended Practices (NDC, ONE Order, BSP/ARC settlement, Resolution 753 baggage tracking, Timatic)** — airline distribution, settlement, baggage, and travel-document data.
- **GDS standards (Amadeus / Sabre / Travelport — EDIFACT and modern API specifications)** — global distribution system shopping, booking, and ticketing protocols.
- **ISO 18513 and ISO/TC 228 deliverables** — terminology and quality criteria for tourism services and accommodation.
- **WTTC Safe Travels and Hotel Sustainability Basics; Green Key, EarthCheck, GSTC Industry Criteria** — travel and hospitality safety and sustainability assurance.
- **CLIA (Cruise Lines International Association) Cruise Industry Operational Safety Review; IMO SOLAS Chapters II / III / V** — cruise operational safety and passenger-ship regulation.
- **EU Regulation 261/2004, US DOT 14 CFR Part 259, Montreal Convention 1999, EU Package Travel Directive 2015/2302** — passenger rights, irregular-operations compensation, carrier liability, and packaged-travel consumer protection.
- **PCI DSS, GDPR, APEC CBPR** — card-not-present payment data security and traveller-personal-data protection as acutely applied across travel & hospitality.
- **AAA Diamond, Forbes Travel Guide, Michelin Guide rating systems** — third-party hospitality service-rating frameworks.

**Transportation & Logistics**

- **SCOR (Supply Chain Operations Reference) — APICS/ASCM** — cross-modal supply-chain process taxonomy used as a process anchor by carriers, forwarders, and 3PLs.
- **GS1 Global Logistics standards (SSCC, GLN, GTIN, EPCIS)** — identification of logistic units, parties, products, and event-based traceability.
- **UN/CEFACT (UN Layout Key, UN/EDIFACT, MMT Reference Data Model)** — international trade and transport messaging.
- **EDI standards (ANSI X12 — 204, 214, 856, 990, 997; EDIFACT IFTMIN / IFTSTA / IFTMBF)** — trading-partner transport messaging.
- **IATA Cargo Resolutions (618, 619, 670, 672), Cargo-XML, ONE Record, e-AWB, CASS** — air cargo data, settlement, and message standards.
- **ICAO Annex 18 / IATA DGR** — air dangerous goods.
- **IMO Conventions (SOLAS, MARPOL, STCW, ISPS, MLC)** — maritime safety, pollution prevention, training, security, and labour.
- **IMO IMDG Code** — maritime dangerous goods.
- **DCSA (Digital Container Shipping Association)** — container shipping data and process interoperability.
- **BIMCO, FIATA, FONASBA forms** — chartering, freight forwarding, and agency standard contracts.
- **ISO 6346** — container identification and marking.
- **AAR Interchange Rules, UIC leaflets, OTIF / COTIF, CIM / SMGS** — rail interchange and international rail consignment.
- **CMR Convention** — international carriage of goods by road.
- **ADR / RID** — European agreements for road and rail dangerous goods.
- **FMCSA Hours-of-Service / ELD Mandate, EU Mobility Package (Reg 561/2006)** — driver safety and rest-time regulation.
- **WCO SAFE Framework, AEO** — supply-chain security accreditation.
- **WCO Harmonized System, Single Window Reference Data Model** — tariff classification and customs data.
- **C-TPAT, EU UCC, ICS2, CBP ACE** — customs trusted-trader and electronic-filing regimes.
- **TAPA FSR / TSR / PSR** — freight security requirements for facility, trucking, and parking.
- **GLEC Framework / ISO 14083** — logistics greenhouse-gas emissions accounting.
- **ISO 39001** — road traffic safety management systems.
- **Hague-Visby Rules, Hamburg Rules, Rotterdam Rules, Montreal Convention, Warsaw Convention** — carrier liability conventions.

**Public Sector & Government**

- **TOGAF Government Reference Model and FEAF / FEA Performance Reference Model** — government enterprise architecture reference models.
- **OECD Digital Government Principles, OECD Recommendations on Public Service Leadership and Capability** — international good-practice frameworks for public administration and digital government.
- **OMB Circulars (A-11 budget preparation, A-123 internal controls, A-130 information management)** — US federal management policy.
- **EU Public Procurement Directives (2014/24/EU classical, 2014/25/EU utilities, 2014/23/EU concessions); FAR / DFARS** — public-sector procurement and contracting regimes.
- **IPSAS (International Public Sector Accounting Standards), IMF GFSM 2014, COFOG (Classification of the Functions of Government)** — public-sector financial reporting and statistics.
- **INTOSAI ISSAI standards** — supreme-audit-institution professional standards.
- **NIST SP 800-53, NIST SP 800-37 Risk Management Framework, FISMA, FedRAMP** — federal information-security and authorisation regimes.
- **NIST SP 800-63 (Digital Identity Guidelines), eIDAS Regulation (EU 910/2014, eIDAS 2.0)** — government digital identity and trust services.
- **WCAG 2.x, Section 508 (29 USC 794d), EU Web Accessibility Directive 2016/2102** — public service digital accessibility.
- **NIEM (National Information Exchange Model), DCAT-AP, ISA² Core Vocabularies** — government data interchange and open-data semantics.
- **FEMA NIMS / ICS, ISO 22320, Sendai Framework for Disaster Risk Reduction 2015-2030** — emergency management and disaster risk reduction.
- **Open Government Partnership commitments, UN Convention against Corruption (UNCAC), Aarhus Convention** — transparency, integrity, and information rights.
- **VVSG (Voluntary Voting System Guidelines — US EAC), Council of Europe / Venice Commission Code of Good Practice in Electoral Matters** — election technology and electoral administration.
- **UNHCR Refugee Status Determination Guidelines, ICAO Doc 9303 (machine-readable travel documents), IOM standards** — asylum processing and travel-document standards.

**Utilities — Power & Water**

- **IEC 61850** — substation automation, protection, and IED communications.
- **IEC 61968 / 61970 (Common Information Model — CIM)** — utility information model for EMS, DMS, and inter-utility data exchange.
- **IEC 62351** — power-system data and communication security.
- **NERC CIP (CIP-002 to CIP-014)** — North American bulk-electric-system cybersecurity and physical-security standards.
- **NERC Reliability Standards (BAL, FAC, IRO, TOP, PRC, EOP, MOD)** — bulk-electric-system reliability operations, planning, protection, and emergency preparedness.
- **FERC Orders (e.g. 841 storage, 845 generator interconnection, 2222 DER market participation)** — US wholesale electricity market and interconnection rules.
- **ENTSO-E Network Codes (System Operation, RfG/DCC, Emergency & Restoration, CACM, Balancing)** — pan-European TSO operational and market rules.
- **CIGRE Technical Brochures** — international transmission and distribution engineering reference.
- **IEEE 1547** — DER interconnection with electric power systems.
- **IEEE 519, IEEE C57, IEEE 1584** — harmonics, transformers, and arc-flash standards used in utility primary plant.
- **ISO/IEC 27019** — information-security controls for the energy utility industry.
- **ISO 24510 / 24511 / 24512 / 24516 / 24518** — drinking-water and wastewater service activities, asset management, and crisis management.
- **AWWA Standards** — American Water Works Association drinking-water source, treatment, and distribution standards.
- **WHO Drinking-Water Quality Guidelines, WHO Water Safety Plans** — international drinking-water quality and risk-management framework.
- **EU Drinking Water Directive 2020/2184** — quality of water intended for human consumption.
- **EU Urban Wastewater Treatment Directive 91/271/EEC (and 2024 recast)** — collection and treatment of urban wastewater.
- **US Safe Drinking Water Act (42 USC 300f), Clean Water Act (33 USC 1251)** — US federal drinking-water and surface-water regulation.
- **IWA Performance Indicators for Water Supply Services and Wastewater Services** — water-utility benchmarking.
- **ISO 50001** — energy management systems.
- **ISO 55000 series** — asset management for long-life utility infrastructure.

**Other industry anchors not yet exercised in the catalogue but recommended for adoption**

*(All previously listed industries have been promoted to dedicated subsections above.)*

These references describe *what* organisations in a given industry typically do — useful as a starting point, but they must still be adapted to the enterprise's own context and re-expressed in conformant noun-phrase form where necessary. Citing a framework does not exempt a node from §5 (naming) or §4 (decomposition) — frameworks inform the *shape* of the model, not the *form* of its names.

### 9.9 What Does Not Drive Governance

- **Spreadsheets / XLSX / CSV.** Not a source. Ingest scripts produce YAML; YAML produces JSON; nothing flows the other way.
- **Hand-edited JSON in `dist/api/`.** Generated artefacts. Edits are wiped by the next build.
- **Edits made directly to the bundled Python package data.** Same — overwritten by `npm run build:pkg`.
- **The schema definition** lives in `schema/capability.schema.json`; the **lint implementation** in `scripts/lint.ts`. Both are code-of-record. Changes to either require an ARB-approved PR.
- **Value streams** are an orthogonal artefact stored in `catalogue/_value-streams.yaml`. Stages must reference an existing capability id; `build_api` fails the build otherwise. Value streams do not appear inside the capability hierarchy.

---

## Part C — Value Stream Layer

## 10. Value Stream Layer

A **value stream** is an end-to-end flow that delivers value to a stakeholder. Examples: *Order-to-Cash*, *Hire-to-Retire*, *First-Notice-to-Settlement*. Value streams are **orthogonal** to the capability hierarchy: a single stream exercises many capabilities, and a single capability participates in many streams.

### 10.1 Source of truth

`catalogue/_value-streams.yaml`. One file, all streams. Schema: `schema/value-stream.schema.json`.

### 10.2 Identifiers

- **Stream id:** `VS-<n>` with sparse 10/20/30 numbering (e.g. `VS-10`, `VS-20`). Stable; never reused.
- **Stage id:** `VS-<n>.<m>` with sparse 10/20/30 numbering. Stable across stage reordering — `stage_order` is the visual rank, not part of the identity.

### 10.3 Naming

- **Streams** use the bookend pattern: `<Trigger>-to-<Outcome>`. Title Case, hyphenated.
- **Stages** are short noun phrases describing the step (e.g. *Quote Generation*, *Selection & Hire*).

### 10.4 What stages link to

A stage links to:

- **`capability_ids: [BC-...]`** — the L1 capabilities exercised at this stage. Stages link **at L1 only**; the site auto-expands to descendants when filtering. Use `notes` to capture sub-scope detail (e.g. *"AR sub-capability"*).
- **`process_ids: [BP-...]`** — the business processes that realize the work at this stage. May be empty during rollout. Process ids may resolve at any depth (BP1, BP2, BP3, BP4).

### 10.5 Industry tagging

Each stream declares `industries: [...]` from the capability catalogue's industry vocabulary. `Cross-Industry`, when present, must stand alone. Stages may declare `industry_variant` to call out an industry-specific specialisation (e.g. *Healthcare Providers*) without forking the whole stream.

### 10.6 What value streams are not

- They are **not** processes. A stream describes *what* end-to-end flow delivers value, not *how* the work happens. The how lives in [Part D](#11-process-layer).
- They are **not** capabilities. A stream is a flow; a capability is an ability. Order-to-Cash is a stream; *Customer Order Management* is a capability.

---

## Part D — Process Layer

## 11. Process Layer

Business processes describe **how work is done**. Cross-Industry BPs are generated from the Business Capability (BC) catalogue and the Value Stream (VS) catalogue: BP1 roots align 1:1 with Cross-Industry value streams; BP2 mirrors the VS stages; BP3 decomposes each stage into the verb-phrased operational activities that realise the relevant BCs. Industry-specific BPs remain anchored on their domain frameworks (BIAN, eTOM, ACORD, ICMM, industry-PCFs). The 4-level Category → Process Group → Process → Activity depth is preserved; orthogonal to capabilities and value streams.

### 11.1 Source of truth

One YAML file per BP1 (Category) at `catalogue/processes/BP1-<slug>.yaml`. Indexed in `catalogue/processes/_index.yaml`. Schema: `schema/business-process.schema.json`.

### 11.2 Identifiers

`BP-<L1>[.<L2>[.<L3>[.<L4>]]]` mirroring the BC scheme. Sparse 10/20/30 at every level. Maximum depth 4. Step / task granularity (BPMN-level detail) belongs in BPMN diagrams, not in this catalogue.

### 11.3 Naming

Two-tier rule:

- **BP1 root** — aligned to a value stream uses the VS bookend name verbatim (`Order-to-Cash`, `Hire-to-Retire`, `Procure-to-Pay`, `Idea-to-Market`). A non-VS BP1 (rare; only for support functions outside the VS framing) uses a Title-Case noun phrase. The BP1 name is **not** verb-phrased.
- **BP2 / BP3 / BP4** — verb-phrased operational activities, Title Case (`Capture Customer Order`, `Verify Customer Credit`, `Allocate Inventory to Order`, `Generate Customer Invoice`, `Apply Customer Payment`). BP2 typically mirrors a VS stage and may inherit the stage's noun-phrased name when that reads more naturally; BP3 is always verb-phrased.

**Aliases** are disabled by governance — every node has exactly one canonical name. The schema still permits `aliases[]` for future use, but authors must not populate it.

### 11.4 Industry tagging

Same scheme as capabilities: `Cross-Industry` | `<Single>` | `<A; B>`. The capability catalogue's L1 industry vocabulary is the master list — BP industries must match. APQC publishes both Cross-Industry and industry-specific PCFs (Banking, Telecom, Insurance, etc.); industry-specific BP1 files sit alongside Cross-Industry BP1 files exactly the way industry L1 capability files sit alongside Cross-Industry L1 files.

### 11.5 Cross-references

- **`realizes_capability_ids: [BC-...]`** — the capabilities this process realizes. Single source of truth for the BC↔BP link; the reverse direction (`Capability.realizes_processes`) is derived at build time.
- **`framework_refs: [{framework, external_id, version?, url?}]`** — structured cross-walks to APQC PCF (`framework: APQC-PCF`, `external_id: "8.1.1.1"`), BIAN (service domain name), eTOM, ITIL, SCOR. Distinct from `references[]` (free-form URIs); `framework_refs[]` is machine-readable for coverage analytics and external-tool integration.

### 11.6 What business processes are not

- They are **not** capabilities. *Manage Sales Order* (process) realises *Customer Order Management* (capability). The capability is stable; the process is the way the work is currently organised and may change.
- They are **not** value streams. A value stream describes the end-to-end flow; a process is one of the verb-phrased activities executed within a stage of that flow.
- They are **not** BPMN diagrams. The catalogue stops at the activity level; sequence, gateways, and lanes belong in BPMN.

### 11.7 Process Layer Reference Frameworks

Mirror of §9.8 for the BP layer. Each industry's process catalogue is anchored on one or more public reference frameworks; the relevant framework codes are pinned via `framework_refs` on each BP node so downstream consumers can cross-walk to the source. Naming and structure are *informed* by these references but adapted to this catalogue's governance conventions (verb-phrased Title Case, sparse `BP-N0[.M0]` ids, depth-4 cap, MECE within parent). Citing a framework does not exempt a node from §11.3 (naming) or §11.5 (cross-references).

#### Cross-industry baseline

The Cross-Industry BP layer is **generated from the BC catalogue and the VS catalogue**, not authored from APQC PCF or any other process taxonomy. Practitioners think in end-to-end value streams (Order-to-Cash, Procure-to-Pay, Hire-to-Retire) and the capabilities each stage exercises; the BP layer surfaces that model directly.

Synthesis rules (encoded in the `/generate-process` skill):

- **One BP1 per Cross-Industry value stream.** BP1 `name` is the VS bookend (`Order-to-Cash`, `Hire-to-Retire`). BP1 `realizes_capability_ids[]` is the deduped union of every stage's `capability_ids` for that VS.
- **One BP2 per VS stage.** BP2 `name` mirrors the VS `stage_name`; `realizes_capability_ids[]` is the stage's `capability_ids` verbatim.
- **3–7 BP3 activities per BP2.** BP3 names are verb-phrased operational activities derived by walking the realised BCs and choosing operational verbs that match the stage's bookend phase (e.g. *Capture Customer Order*, *Verify Customer Credit*, *Allocate Inventory to Order*, *Apply Customer Payment*). `realizes_capability_ids[]` points to the specific BC L2(s) the activity exercises.
- **Depth stops at L3.** BPMN-level steps belong in diagrams.

The 17 Cross-Industry BP1s occupy the sparse `BP-1000`..`BP-1160` range (kept disjoint from the `BP-130`..`BP-490` range used by industry-specific BP1s):

| BP1 id | Name (= VS name) | Source VS | Primary framework anchor |
|---|---|---|---|
| BP-1000 | Order-to-Cash | VS-390 | APQC-PCF Cross-Industry (secondary cross-walk) |
| BP-1010 | Procure-to-Pay | VS-420 | APQC-PCF + SCOR-S (Source) |
| BP-1020 | Hire-to-Retire | VS-280 | SHRM-BoCK |
| BP-1030 | Idea-to-Market | VS-290 | DCOR (ASCM Design Chain Operations Reference) |
| BP-1040 | Plan-to-Inventory | VS-400 | SCOR-P (Plan) + SCOR-D (Deliver) |
| BP-1050 | Prospect-to-Customer | VS-440 | APQC-PCF Marketing & Sales |
| BP-1060 | Opportunity-to-Order | VS-380 | APQC-PCF Cross-Industry |
| BP-1070 | Issue-to-Resolution | VS-310 | ITIL 4 Incident Management practice |
| BP-1080 | Record-to-Report | VS-460 | APQC-PCF Finance |
| BP-1090 | Acquire-to-Retire | VS-10 | ISO 55000 |
| BP-1100 | Strategy-to-Execution | VS-580 | APQC-PCF Cross-Industry + TOGAF |
| BP-1110 | Risk-to-Mitigation | VS-500 | COSO ERM 2017 + ISO 31000 |
| BP-1120 | Audit-to-Action | VS-80 | IIA Standards |
| BP-1130 | ESG-to-Disclosure | VS-200 | CSRD/ESRS + GRI + ISSB |
| BP-1140 | Crisis-to-Recovery | VS-140 | ISO 22301 + NIST CSF Recover |
| BP-1150 | Threat-to-Mitigation | VS-600 | NIST CSF + ISO 27001 |
| BP-1160 | Discover-to-Automate | VS-150 | Process-mining / Lean |

Properties of the regenerated layer:

- **100% BC L1 coverage by construction.** Every Cross-Industry BC L1 is realised by at least one BP node (`npm run check:bc-coverage`).
- **Aliases disabled by governance.** Each node has exactly one canonical name (§11.3). The schema still permits `aliases[]`; authors must not populate it.
- **APQC-PCF retained as secondary cross-walk where structurally honest.** `framework_refs[]` may include `APQC-PCF` alongside the primary anchor so external tooling and historical cross-walks resolve, but APQC no longer drives Cross-Industry naming or structure.
- **VS `process_ids` resolve into the regenerated tree.** Re-linking is automated by `npm run bp:relink-vs`.

Industry-specific BP1s (the `BP-130`..`BP-490` range, minus the now-retired `BP-370`) are **out of scope** for this generator and remain anchored on their domain frameworks per the per-industry subsections below.

##### Industry-specific PCFs — APQC release status

As of 2026-05, APQC has released **v8.0 of the Cross-Industry PCF** (Feb 2026 release) but **industry-specific PCFs remain at v7.2.x**:

- Banking PCF v7.2.2 (March 2025)
- Health Insurance Payor PCF v7.2.1
- Healthcare Provider PCF v7.2.1
- Life Sciences PCF v6.1/7.2
- Education PCF v7.2.1
- Utilities PCF v7.2.x
- Aerospace and Defense PCF v7.2 *(IBM-donated)*
- Retail PCF v7.2.1
- Automotive (OEM) PCF v7.2.2
- Consumer Products PCF v7.2.x
- Petroleum (Upstream / Downstream) PCFs v7.2

These are referenced by industry-specific BP1s (`BP-130`..`BP-490` except `BP-370`) via `framework_refs[]` alongside BIAN, eTOM, ACORD, ICMM, ICAO and other domain anchors per the per-industry subsections below. See [`schema/business-process.schema.json`](schema/business-process.schema.json) for the full `framework` enum (15 frameworks: APQC-PCF, BIAN, eTOM, ITIL, SCOR, DCOR, COBIT, SHRM-BoCK, ISO-55000, ISO-31000, COSO-ERM, TOGAF, BIZBOK, ACORD, ICMM).

#### Banking & Capital Markets

- **APQC Banking PCF, v7.2.x.** Industry-specific PCF for retail and commercial banking (anchors `BP-130` Operate Banking Products and Services, `BP-140` Operate Capital Markets and Treasury Services).
- **BIAN (Banking Industry Architecture Network) Service Landscape, v9.x+.** Banking-industry reference architecture: ~300 elemental Service Domains organised across categories such as Customer & Channel, Products & Offers, Lending, Deposits, Payments, Trade Banking, Risk & Compliance, Finance & Settlement. Used as a cross-walk target for BP2/BP3 nodes inside `BP-130`/`BP-140` via `framework_refs[].framework: BIAN`.

#### Insurance

- **APQC Banking PCF — Insurance lines** *(where applicable)* and ACORD reference (anchors `BP-150` Operate Insurance Underwriting, Policy, and Claims).
- **ACORD Reference Architecture.** Insurance-industry reference comprising an Information Model (Policy, Party, Claim, Financial Transaction), a Capability Model (un-sequenced activities across the value chain), and a Process Model (workflow-oriented reference processes covering Distribution, Underwriting, Policy Administration, Claims, Reinsurance, Customer Service). Public overview: <https://www.acord.org/standards-architecture/reference-architecture>. Used as a cross-walk target via `framework_refs[].framework: BIAN` (where insurance lines overlap) or `external_id` referencing ACORD capability/process names.

#### Telecommunications

- **APQC Telecommunication PCF, v7.2.x.** Industry-specific PCF for fixed and mobile communications providers.
- **TM Forum Frameworx (eTOM, SID, TAM, ODA), GB921 v21.x+.** Telecom-industry reference comprising the Business Process Framework (eTOM), Information Framework (SID), Application Framework (TAM), and Open Digital Architecture. eTOM organises processes across three vertical areas (Strategy/Infrastructure & Product, Operations, Enterprise Management) and four horizontal functional groupings (Customer, Service, Resource, Supplier/Partner). Anchors `BP-160` Operate Communications Networks and Services. Public summary: <https://www.tmforum.org/open-digital-architecture/process-framework-etom/>.

#### Healthcare Providers

- **APQC Healthcare Provider PCF, v7.2.1** *(KPMG-donated)*. Industry-specific PCF for hospitals and care networks. Restructures the cross-industry PCF with categories relevant to direct medical-services delivery. Anchors `BP-170` Deliver Patient Care and `BP-180` Manage Clinical Operations and Health Information.
- **HL7 / FHIR** — clinical data interchange standard; used at the data layer rather than as a process taxonomy. Cross-referenced where specific processes generate or consume FHIR resources.
- **The Joint Commission accreditation standards, ISMP medication-safety standards** — inform the *content* of clinical and pharmacy processes but are not modelled as `framework_refs` (regulatory rather than process taxonomies).

#### Pharmaceuticals & Life Sciences

- **APQC Life Sciences PCF, v6.1 / v7.2.x** *(formerly the Pharmaceutical PCF)*. Industry-specific PCF aligned with NAICS 3254 and 3391. Anchors `BP-190` Discover and Develop Therapeutics and `BP-200` Manufacture, Supply, and Pharmacovigilance.
- **ICH guidelines** (E6 Good Clinical Practice, Q10 Pharmaceutical Quality System, Q9 Quality Risk Management, E2A-E2F Pharmacovigilance) — inform the *content* of clinical-development, manufacturing-quality, and pharmacovigilance processes.
- **FDA / EMA / PMDA / CDSCO regulatory submission frameworks** — inform regulatory-submission processes; cross-references via `framework_refs[].framework: APQC-PCF` plus free-form `references[]` URIs.

#### Petroleum (Oil & Gas)

- **APQC Upstream Petroleum PCF, v7.2.x** *(anchors `BP-210`)* and **APQC Downstream Petroleum PCF, v7.2.x** *(anchors `BP-220`)*. The two industry segments are intentionally separated; midstream is split between the two depending on operating model.
- **IOGP (International Association of Oil & Gas Producers) standards.** Used as evidence references for upstream operating processes.
- **SPE Petroleum Resources Management System (SPE-PRMS).** Resource classification framework; cited in resource-evaluation processes.
- **API standards, IPIECA reporting standards.** Operating and reporting standards across the value chain.

#### Aerospace & Defense

- **APQC Aerospace and Defense PCF, v7.2.x** *(IBM-donated)*. Industry-specific PCF restructuring the cross-industry taxonomy for A&D-specific operating categories (mission systems engineering, configuration management, contract and earned-value management). Anchors `BP-230` Manage Aerospace and Defense Programs.
- **AS9100 (Quality Management Systems for Aerospace).** Standard for aerospace quality; informs the *content* of A&D quality and engineering processes but is not pinned as a `framework_refs` entry.
- **DoD acquisition lifecycle (DoDI 5000.02), ITAR / EAR export controls.** Inform program and export-control processes.

#### Education

- **APQC Education PCF, v7.2.1** *(supports both higher education and K-12)*. Industry-specific PCF restructured for education organisations. Anchors `BP-240` Manage Student Lifecycle and `BP-250` Manage Curriculum, Programmes, and Research.
- **CHEA / ENQA / TEQSA accreditation processes**, **CEDS (Common Education Data Standards)**, **ISCED (International Standard Classification of Education)** — inform the *content* of accreditation, data, and curriculum processes.

#### Utilities (Power & Water)

- **APQC Utilities PCF, v7.2.x.** Industry-specific PCF restructuring the cross-industry taxonomy for energy and utility organisations (generation, transmission, distribution, retail). Anchors `BP-260` Operate Energy and Water Asset Operations and `BP-270` Manage Utility Customer and Regulatory Operations.
- **NERC Reliability Standards (BAL, FAC, IRO, TOP, PRC, EOP, MOD), NERC CIP** — inform reliability-operations and cybersecurity processes for North American bulk-electric-system operators.
- **IEC 61850 (substation automation), IEC 61968/61970 (CIM)** — inform network-operations processes and meter-data management.
- **AWWA Standards, WHO Drinking-Water Quality Guidelines, EU Drinking Water Directive 2020/2184** — inform water-utility production, treatment, and distribution processes.
- **ENTSO-E Network Codes, FERC Orders.** Inform European TSO and US wholesale electricity market processes.

#### Retail & Consumer Goods

- **APQC Retail PCF, v7.2.1.** Industry-specific PCF restructuring the cross-industry taxonomy for omni-channel retailers. Anchors `BP-280` Operate Retail Merchandising and Stores. Includes operating categories Develop and Manage Customer Experience, Market Products and Services, Merchandise Products and Services, and Deliver Products.
- **APQC Consumer Products PCF, v7.2.x** *(IBM-donated)*. Companion industry PCF for consumer-products manufacturers; informs portions of `BP-280` related to brand and trade-promotion management.
- **ARTS / NRF data model, GS1 (GTIN, GLN, GDSN), EDI 850/810** — inform retail master-data and electronic commerce processes; cited in `references[]` rather than `framework_refs` (data-interchange standards rather than process taxonomies).

#### Automotive (OEM)

- **APQC Automotive (OEM) PCF, v7.2.2.** Industry-specific PCF for vehicle OEMs covering vehicle program management, dealer network management, and aftermarket. Anchors `BP-290` Manage Vehicle Programs and Dealer Network.
- **IATF 16949** *(automotive quality management)*, **AUTOSAR** *(automotive software architecture)*, **ISO 26262** *(functional safety for automotive E/E systems)* — inform vehicle-engineering, quality, and safety processes; cited in `references[]`.
- **NHTSA / KBA / EU type-approval frameworks** — inform homologation, recall, and field-action processes.

#### Health Insurance Payor

- **APQC Health Insurance Payor PCF, v7.2.1.** Industry-specific PCF for health-plan operators covering enrolment, provider network, claims adjudication, care management, and member services — distinct from the Healthcare Provider PCF (BP-170/180) and from general Insurance (BP-150). Anchors `BP-300` Operate Health Insurance Payor.
- **HEDIS, NCQA Star Ratings, MLR (Medical Loss Ratio) reporting** — inform regulatory and quality-reporting processes specific to US health plans.
- **HL7 / FHIR, X12 837/835** — inform health-claims data and provider-network data exchange; cited in `references[]`.

#### Mining & Metals

- **ICMM Mining Principles** *(updated December 2024)*. Industry standard from the International Council on Mining and Metals; informs the *content* of mining processes, especially safety, environmental, and tailings management. Anchors `BP-310` Operate Mining and Metals Lifecycle.
- **CRIRSCO Reporting Standards (JORC, SAMREC, NI 43-101, PERC, SME)** — international family of resource and reserve reporting standards; cited at the BP2 for mineral exploration and resource definition.
- **GISTM (Global Industry Standard on Tailings Management), ICMM Integrated Mine Closure Good Practice Guide (3rd Ed., February 2025)** — inform tailings-management and mine-closure processes.
- **APQC has no published Mining-specific PCF** (as of May 2026); BP-310 is structured on ICMM lifecycle stages with cross-walks to APQC Cross-Industry where applicable.

#### Real Estate

- **OSCRE Industry Data Model (IDM)** *(Open Standards Consortium for Real Estate)*. Recognised global standard for real estate data exchange covering 130+ use cases across leasing, space management, facility management, and investment management. Anchors `BP-320` Operate Real Estate Asset and Property Management. Public summary: <https://www.oscre.org/>.
- **RESO Data Dictionary** *(Real Estate Standards Organization)*. North American MLS data standard for residential real estate; informs `BP-330.10` Manage Real Estate Listing and Brokerage.
- **IPMS (International Property Measurement Standards), RICS Standards, USPAP** — inform property-measurement, valuation, and appraisal processes; anchor `BP-330.40` Manage Real Estate Valuation and Appraisal.

#### Public Sector & Government

- **FEAF (Federal Enterprise Architecture Framework), v3 (US)**. Federal-government EA framework with Business Reference Model categorising government services. Anchors `BP-340` Manage Public Service and Benefit Delivery, `BP-350` Manage Public Sector Revenue and Compliance, `BP-360` Manage Public Sector Programs and Funding.
- **TOGAF Government Reference Model**, **OMB Circulars (A-11, A-123, A-130)** — inform US-federal program and budget management processes.
- **IPSAS (International Public Sector Accounting Standards), GFSM (IMF Government Finance Statistics Manual), COFOG (UN Classification of Functions of Government)** — inform public-sector financial and statistical reporting processes.
- **FAR (US Federal Acquisition Regulation), EU Procurement Directives** — inform `BP-360.10` Manage Public-Sector Procurement.
- **NIST SP 800-53** *(US federal cybersecurity controls)* — informs IT-related public-sector compliance processes.

#### Travel & Hospitality

- **AHLA Uniform System of Accounts for the Lodging Industry (USALI), 11th Edition** — accounting and operating-metric standard for the lodging industry; informs hotel operations and revenue-management processes.
- **HEDNA (Hotel Electronic Distribution Network Association) and OpenTravel Alliance (OTA) standards** — distribution and reservation messaging standards; inform `BP-380.30` Manage Distribution and Channel.
- **HTNG (Hospitality Technology Next Generation) reference architecture** — technology and integration standards across PMS, CRS, RMS.
- **AHRA / IATA Resolutions** — air-travel industry standards (where Travel & Hospitality overlaps with airline/cruise).
- Anchors `BP-380` Operate Hospitality Properties and Distribution.

#### Media, Entertainment & Telecom Content

- **APQC Broadcasting / Radio / TV / Cable / Media PCF, v7.2.x** — industry-specific PCF for broadcasters and content distributors.
- **MovieLabs 2030 Vision and Common Workflow** — production and post-production reference for film/TV studios.
- **SMPTE standards (e.g. ST 2110, IMF, EIDR)** — production, mastering, and content-identifier standards.
- **EBU (European Broadcasting Union) reference frameworks**, **DPP (Digital Production Partnership) standards** — broadcaster-to-broadcaster delivery standards.
- Anchors `BP-390` Develop, Produce, and Distribute Content.

#### Professional Services

- **APQC Consulting / Professional Services PCF, v7.2.x** — industry-specific PCF for consulting firms, IT service providers, audit and law firms.
- **CMMI for Services (CMMI-SVC), v2.0** — service-delivery process maturity reference.
- **Service Performance Insight (SPI) Service Performance Best Practices Survey** — operational benchmarks for engagement profitability and resource utilisation.
- **PMI Standard for Program Management** — informs program- and engagement-management processes.
- Anchors `BP-400` Operate Professional Services Engagements.

#### Transportation & Logistics

- **APQC Cross-Industry PCF** *(no published L&T-specific industry PCF as of May 2026)* — transport/logistics processes covered as a specialisation of Cross-Industry BP-40.
- **SCOR (Supply Chain Operations Reference) v14.0** — APICS/ASCM reference model with Plan-Source-Make-Deliver-Return-Enable categories. Informs the structure of `BP-410` Operate Transportation and Logistics Services.
- **GS1 Global Logistics Standards (Logistics Interoperability Model)**, **UN/CEFACT Multi-Modal Transport Reference Data Model** — data-interchange standards for shipments and consignments.
- **IATA Resolutions, IMO conventions (SOLAS, MARPOL), AAR Operations Specifications** — air, maritime, and rail operating standards.
- Anchors `BP-410` Operate Transportation and Logistics Services.

#### Software & Technology

- **SaaS Capability Maturity Model (SaaS CMM), TM Forum ODA, ITIL 4** — service-strategy/design/transition/operation references for SaaS and tech operators.
- **TSIA (Technology Services Industry Association) frameworks** — customer-success, professional-services, and support frameworks for technology vendors.
- **OpenChain ISO/IEC 5230** — open-source compliance for software products.
- **DevOps / SRE practices (Google SRE Book; DORA capability model)** — inform engineering and operational processes for software products.
- Anchors `BP-420` Operate Software-as-a-Service Lifecycle.

#### Air Traffic Control

- **ICAO Doc 4444 — Air Traffic Management (PANS-ATM)** — global ATM standard.
- **ICAO Doc 9750 — Aviation System Block Upgrades (ASBU)** — modernisation roadmap.
- **EUROCONTROL ATM Master Plan and Single European Sky regulations** — pan-European ATM operations.
- **FAA Order 7110.65 — Air Traffic Control** — US-domestic ATC procedures.
- **CANSO Standard of Excellence in Safety Management** — performance-based ANSP safety reference.
- Anchors `BP-430` Operate Air Traffic Management.

#### Engineering Services

- **APQC Engineering / Construction PCF** *(no specific industry PCF; uses Cross-Industry BP-100 + Engineering specialisation)*.
- **ISO 19650 series — Building Information Modelling (BIM)** — common data environment and information delivery.
- **AECO project lifecycle (AIA Phases / RIBA Plan of Work)** — design and construction project phases.
- **PMI Construction Extension to the PMBOK Guide** — construction-specific project management reference.
- Anchors `BP-440` Deliver Engineering and Construction Services.

#### HVAC & Building Automation Systems

- **ASHRAE standards (62.1 Ventilation, 90.1 Energy, 15 Refrigeration Safety, Standard 211 Energy Audits)** — HVAC engineering reference.
- **BACnet (ASHRAE 135) and KNX (ISO/IEC 14543-3) standards** — building-automation interoperability standards.
- **AHRI certification programs** — HVAC equipment performance certification.
- **EU F-Gas Regulation 517/2014, US EPA Section 608** — refrigerant-handling regulatory regimes.
- Anchors `BP-450` Operate HVAC and Building Automation Lifecycle.

#### Electrical Components & Equipment

- **IEC standards (60204, 61439, 61010, 61508, 62443)** — electrical safety, switchgear, machinery, functional safety, industrial cybersecurity.
- **IPC standards (IPC-A-600, IPC-A-610)** — electronics manufacturing acceptability standards.
- **UL listings (UL 489, UL 1741)** — North American product safety listings.
- **ISO 9001 and IATF 16949 (where automotive supply)** — quality management.
- Anchors `BP-460` Develop and Operate Electrical Equipment.

#### Manufacturing & Industrial

- **ISA-95 (IEC 62264) — Enterprise-Control System Integration** — Level 0–4 manufacturing operations management reference.
- **APQC Cross-Industry PCF (BP-40 + BP-100)** — most manufacturing processes are Cross-Industry; this BP1 captures discrete- and process-manufacturing specialisations.
- **TPM (Total Productive Maintenance), OEE (Overall Equipment Effectiveness)** — operational measurement frameworks.
- **MESA (Manufacturing Enterprise Solutions Association) MOM Model** — Manufacturing Operations Management reference.
- **IEC 62443 (industrial cybersecurity)** — OT-specific cybersecurity reference.
- Anchors `BP-470` Operate Manufacturing and Industrial Operations.

#### Agriculture & Food Production

- **APQC Food & Beverage PCF, v7.2.x** *(also covers agriculture-adjacent food manufacturing)*.
- **GLOBALG.A.P. Integrated Farm Assurance** — farm-level certification standard.
- **FSMA (US Food Safety Modernization Act), EU General Food Law (EC 178/2002)** — food-safety regulatory regimes.
- **ISO 22000 / FSSC 22000** — food-safety management systems.
- **AgGateway, GS1 Foundation, ISO 11783 (ISOBUS)** — agricultural data and equipment interoperability standards.
- Anchors `BP-480` Operate Agriculture and Food Production.

#### Chemicals

- **APQC Cross-Industry PCF + chemical specialisation** *(no published Chemicals-specific PCF)*.
- **REACH (EU Regulation 1907/2006)** — registration, evaluation, authorisation, and restriction of chemicals.
- **GHS (Globally Harmonized System)** — classification and labelling of hazardous chemicals.
- **ACC Responsible Care®** — chemical-industry sustainability and operational-excellence framework.
- **OSHA PSM, EU Seveso III Directive 2012/18/EU** — process-safety management for major-hazard chemical operations.
- **ISO 9001 and ISO 14001** — quality and environmental management.
- Anchors `BP-490` Operate Chemical Manufacturing and Compliance.

#### How to add a new industry's process catalogue

Same workflow as adding a new BC industry under §9.8:

1. **Identify the canonical framework(s)** for the target industry (typically the APQC industry PCF plus one or two industry-specific architectures or standards). Public-summary URLs and version numbers are required.
2. **Add a subsection here** (under §11.7) covering the framework(s) and the BP1 file(s) they anchor. Same shape as the subsections above.
3. **Author the BP1 file(s)** with `industry: <BC L1 industry vocabulary value>` and `framework_refs[]` pinning each anchoring framework with `external_id` set to the framework's identifier for that node (where applicable).
4. **Run `npm run lint`** before commit. Lint enforces that the industry tag matches the BC L1 vocabulary (single source of truth: §7.7 / §9.8).

If the industry's framework isn't yet documented here, the new subsection lands in the **same PR** as the BP1 file(s) — never separately.

---

## Part E — Cross-Layer Linkage

## 12. Cross-Layer Linkage

The three artefacts (BC, VS, BP) form an orthogonal triangle, not a hierarchy:

```
        Capabilities (BC)
       /                 \
      /                   \
  realizes              exercises (capability_ids)
      \                   /
       \                 /
        Processes (BP) — process_ids → Value Streams (VS)
```

A value stream stage references both **capabilities** (`capability_ids[]`) and **processes** (`process_ids[]`). A process can independently reference the **capabilities** it realizes (`realizes_capability_ids[]`). Capabilities don't reference outward — their backlinks are derived at build time:

- `Capability.realizes_processes` ← derived from `BP.realizes_capability_ids`.
- `Capability.value_stream_stages` ← derived from VS stage `capability_ids[]`.
- `BusinessProcess.realized_in_value_streams` ← derived from VS stage `process_ids[]`.

### 12.1 Worked example: Order-to-Cash

```
VS-310 Order-to-Cash (Cross-Industry)
├── VS-310.10 Order Capture
│   capability_ids: [BC-100, BC-130]
│   process_ids:    [BP-30.10.10, BP-30.10.20]
├── VS-310.20 Order Fulfilment
│   capability_ids: [BC-100, BC-180]
│   process_ids:    [BP-30.20.10]
├── VS-310.30 Invoicing
│   capability_ids: [BC-90]
│   process_ids:    [BP-90.30.10]
└── VS-310.40 Cash Application
    capability_ids: [BC-90]
    process_ids:    [BP-90.30.20]
```

The same capability (`BC-100 Customer Order Management`) appears in multiple stages — totally fine. The same process can also appear in multiple stages of multiple streams. None of this introduces a hierarchy; the relationships are many-to-many.

### 12.2 When to use which artefact

| Question | Artefact |
|---|---|
| What does the business need to be able to do? | Capability (BC) |
| How is the work organised today? | Process (BP) |
| Which end-to-end flow does this work belong to? | Value Stream (VS) |
| Which capabilities are exercised when this stream runs? | VS stage `capability_ids[]` |
| Which processes implement those capabilities at this stage? | VS stage `process_ids[]` |
| Which streams use this capability? | `Capability.value_stream_stages` (derived) |
| Which processes realize this capability? | `Capability.realizes_processes` (derived) |

### 12.3 Authoring discipline

- **Authoring direction is outward from capabilities.** Capabilities never reference downward — the BP and VS artefacts reference the BCs they connect to. This keeps the BC catalogue stable and lets a single capability appear in dozens of streams and processes without churning the BC files.
- **Process and value-stream changes are reviewed by their owners** (CODEOWNERS), independently of capability changes.
- **A process or stream can be deprecated without touching capabilities.** A capability can be deprecated only after every BP that realizes it and every VS stage that exercises it has been updated (lint enforces).

---

## Part F — Macro Capability Layer

## 13. Macro Capability Layer

When the L1 layer grows beyond the 10–20 sweet spot recommended in [Section 3](#3-capability-levels), unaided consumption gets difficult. The Cross-Industry baseline in this catalogue is the canonical case: it ships with 41 L1s. A **Macro Capability** is a thin navigation overlay that groups a small set of L1s for executive consumption without changing any of them.

### 13.1 Source of truth

- Single file: `catalogue/_macro-capabilities.yaml`.
- Schema: [`schema/macro-capability.schema.json`](schema/macro-capability.schema.json).
- Translation sidecars: `catalogue/i18n/<locale>/_macro-capabilities.yaml`, validated by [`schema/i18n.schema.json`](schema/i18n.schema.json) (`kind: macro-capability`).

### 13.2 Identifiers

- **Macro id:** `MC-<n>` with sparse 10/20/30 numbering, e.g. `MC-10`, `MC-20`. Stable; never reused.
- Distinct prefix (`MC-`) keeps macros unambiguous from `BC-` capabilities; the namespace does not overlap with future BC ids.

### 13.3 Naming

- **Title Case noun phrase, 2–5 words.** No verbs, no articles. Same rules as capability names ([Section 5](#5-naming-convention)).
- Names express the *executive theme* of the L1s grouped, not a duplicate of any single L1.

### 13.4 What macros link to

- **`capability_ids` is L1 only.** Macros never reference L2+ ids; sub-scope detail belongs in the L1 itself.
- **MECE between macros.** Every Cross-Industry L1 belongs to **exactly one** macro. Lint and `npm run check:macro-coverage` enforce this — orphans (no claim) and double-claims (two macros) both fail strict mode.
- Macros do **not** appear in value-stream `capability_ids` or in business-process `realizes_capability_ids`. Stages and processes continue to anchor on L1 unchanged.

### 13.5 Industry tagging

- Same vocabulary as the rest of the catalogue ([Section 7.7](#77-industry-classification)). `Cross-Industry` must stand alone.
- The Cross-Industry baseline ships with 9 macros covering all 41 Cross-Industry L1s. The schema supports industry-specific macros (`industry: Banking`, etc.) for future use; authoring them is out of scope today.

### 13.6 Reference baseline (Cross-Industry)

The shipped Cross-Industry macros are aligned with the BC-ID hundred blocks the catalogue already encodes, so the grouping reads naturally to anyone familiar with the existing numbering:

| Macro | Name | Covers BC ids | Count |
|---|---|---|---:|
| `MC-10` | Enterprise Governance & Risk | `BC-100`..`BC-170` | 8 |
| `MC-20` | Corporate Finance | `BC-200`..`BC-240` | 5 |
| `MC-30` | Human Capital | `BC-300` | 1 |
| `MC-40` | Customer & Commercial | `BC-400`..`BC-440` | 5 |
| `MC-50` | Supply Chain & Procurement | `BC-500`..`BC-530` | 4 |
| `MC-60` | Technology & Information | `BC-600`..`BC-620` | 3 |
| `MC-70` | Workplace & Facilities | `BC-700`, `BC-710` | 2 |
| `MC-80` | Quality, Innovation & Knowledge | `BC-720`..`BC-740`, `BC-800`..`BC-850` | 9 |
| `MC-90` | Project, Change & Process | `BC-900`..`BC-930` | 4 |

Adopters can re-cluster freely (e.g. fold MC-70 into MC-30 as a "People & Workplace" macro) — the MECE lint check catches any drift, and the `mc:add` CLI keeps id allocation deterministic.

### 13.7 What macros are not

- **Not capabilities.** They have their own id space (`MC-`) and live outside the BC tree. They are *not* nodes the tree decomposes through.
- **Not strategic statements.** They are a navigation aid; the strategic narrative lives on L1 (and below).
- **Not a substitute for the L1 layer.** Removing a macro never removes an L1; reassigning an L1 between macros does not touch the L1 id, level, or any downstream link.
- **Optional.** A repository can ship without `_macro-capabilities.yaml`; the rest of the catalogue and the wheel keep working unchanged.

### 13.8 Lifecycle

- New macro: `npm run mc:add -- --name "..." --capabilities BC-100,BC-110,...` picks the next sparse `MC-` id and writes the entry.
- Move an L1 between macros: edit `_macro-capabilities.yaml` directly. `check:macro-coverage` will catch any MECE violation.
- Deprecate a macro: set `deprecated: true` and `deprecation_reason`; optionally point `successor_id` at the macro that absorbs its L1s. The L1s themselves are unchanged.
- Adding a new Cross-Industry L1: register the new id in exactly one macro's `capability_ids` in the same PR. CI fails otherwise (`check:macro-coverage --strict`).

### 13.9 Wheel surface

The Python wheel exposes the layer additively:

```python
from turbo_ea_capabilities import (
    load_macros,                   # all macros, author order
    get_macro,                     # by MC-id
    get_macros_for_capability,     # walks to L1 ancestor, returns the (≤1) claiming macro
    get_capabilities_in_macro,     # Capability objects in the macro
)
```

Every L1 carries a derived `macro_id` backlink populated at build time. Pre-existing wheel callers are unaffected: no field is removed, `Capability.level` stays bounded `[1..4]`, and `SCHEMA_VERSION` does not change when only macros are added or edited.

### 13.10 Site rendering

When `_macro-capabilities.yaml` is present, the Astro site renders the macros as the visual L1 tier on the [`/capabilities`](https://catalog.turbo-ea.org/capabilities) page: each macro is a top-level card; the BC L1s it claims appear as L2-style children inside; their L2s/L3s become L3/L4 inside the card. Industry-specific L1s with no macro keep their original L1 card position under their industry. Each macro also has its own deep-link page at `/macro/MC-10`..`/macro/MC-90`, mirroring the per-L1 detail page.

The underlying JSON artefacts and the Python wheel keep BC L1 at `level: 1` — the shift is purely a presentation transform built on top of the existing catalogue browser. Consumers that ignore the macro layer see exactly the same tree they always did.

---

## 14. Glossary

| Term | Definition |
|---|---|
| **ADM** | Architecture Development Method (TOGAF). |
| **APQC PCF** | APQC Process Classification Framework — Cross-Industry process taxonomy with 4 levels (Category → Process Group → Process → Activity). Anchor framework for the BP layer. |
| **ARB** | Architecture Review Board. |
| **Business Capability** | See [Section 1](#1-definition). |
| **Business Context** | An end-to-end flow (value stream, scenario, journey) such as Order-to-Cash or Procure-to-Pay that exercises multiple capabilities in sequence. *Not* a capability. |
| **Business Process** | See [Section 11](#11-process-layer). HOW work is done. |
| **Capability Map** | A structured representation of capabilities, typically rendered as a hierarchical or tiled diagram. |
| **Framework Ref** | Structured cross-reference to an external framework (APQC-PCF, BIAN, eTOM, ITIL, SCOR). Machine-readable cousin of free-form `references[]` URIs. |
| **MECE** | Mutually Exclusive, Collectively Exhaustive. |
| **Noun Phrase** | A grammatical unit whose head is a noun (e.g. *Customer Order Management*). Names a thing; does not describe an action. |
| **TOGAF** | The Open Group Architecture Framework. |
| **Macro Capability** | See [Section 13](#13-macro-capability-layer). A navigation overlay above L1 that groups L1 capabilities for executive consumption. `MC-` id space, MECE between macros, single-file source of truth. Orthogonal artefact — does not enter the BC tree. |
| **Value Stream** | An end-to-end set of activities delivering value to a stakeholder; orthogonal to capabilities. See [Section 10](#10-value-stream-layer). |

---

*This document is a reference governance model. It is intended to be adopted, adapted, and ratified by an enterprise's Architecture Review Board to fit local context and tooling.*
