<p align="center">
  <img src="docs/assets/ziri-banner.jpg" alt="Ziri the firefly. Your audience. Your data. No algorithm. The open-source, free creator platform." width="100%">
</p>

<p align="center">
  <b>A free, open-source alternative to Kajabi and Stan Store.</b><br>
  <b>Your audience. Your data. No algorithm. No subscription cost.</b><br>
  Your own website and phone app to sell to fans and build a community.<br>
  No monthly fee. No cut of your sales. No platform that can change the rules on you.
</p>

<p align="center">
  <img alt="Status: in development" src="https://img.shields.io/badge/status-in%20development-c6f36b?style=flat-square&labelColor=0f1a3a">
  <img alt="License: AGPL-3.0 planned" src="https://img.shields.io/badge/license-AGPL--3.0%20planned-f3e37a?style=flat-square&labelColor=0f1a3a">
  <img alt=".NET 10" src="https://img.shields.io/badge/.NET-10-8fd6e8?style=flat-square&labelColor=0f1a3a">
  <img alt="Runs on AWS" src="https://img.shields.io/badge/runs%20on-your%20own%20AWS-8fd6e8?style=flat-square&labelColor=0f1a3a">
</p>

<p align="center">
  <a href="#the-problem">The problem</a> ·
  <a href="#why-ziri">Why Ziri</a> ·
  <a href="#features">Features</a> ·
  <a href="#how-it-works">How it works</a>
</p>

---

## The problem

Once you get popular as a creator, your world ends up scattered. Short videos live on one app, long videos on another, courses on a course site, merch in a separate shop, paid content behind yet another subscription, and your community somewhere else again. Each platform owns a slice of your audience, takes its own fee and decides who sees your work.

Your fans have to chase you across all of them, and you never really get to know them in one place.

**Ziri brings everything together in one place that's yours:**

| What | In Ziri |
|---|---|
| Courses | Self-paced video lessons fans buy once and keep |
| Merch | Shipped by you, or printed on demand |
| Long and short videos | Posted once, in your own app |
| Paid content | Downloads, members-only posts and monthly memberships |
| Calls and events | One-on-one paid calls, concerts, live streams and meet and greets |
| Your community | Fans comment, like, post, make friends and show up for your events |
| Your email list | Reach fans directly, with no algorithm in between |

## Why Ziri

Creators pay every month to rent a storefront on someone else's platform, and that platform owns the relationship with their fans. Ziri flips that: every creator runs their own copy.

| | Typical creator platform | Ziri |
|---|---|---|
| Monthly fee | Yes, often rising with your success | None. You pay only AWS running costs, with a cap you set |
| Cut of your sales | Some platforms take one | None. Payments go straight to your own Stripe |
| Who owns your fans and content | The platform | You |
| Your own phone app | Extra cost, or not offered | Included, listed under your own name |
| Can be shut down or changed under you | Yes | No. It runs in your own account |
| Source code | Closed | Open once released |

## Features

**Built and running on a test site**

- [x] Fan accounts with email sign-in codes, profiles, friends and blocking
- [x] Separate safety rules for fans under 13, 13 to 17, and adults
- [x] Creator and fan posts with photos and video, comments and likes
- [x] Automatic checks on uploaded photos and video before they go live
- [x] Protected video playback
- [x] Events: concerts, live streams, meet and greets and drops, with "I'm going", who's going, change and cancel notices, all in each fan's own time zone
- [x] A command-line tool for the creator to post and run events

**Release 1**

- [ ] Launch button and a friendly setup screen: name, logo, photos, colours, social links
- [ ] "Try it on your computer" mode before launching
- [ ] Creator dashboard on the web and phone
- [ ] One-link page for your bio
- [ ] Stripe checkout: digital downloads, discount codes, checkout add-ons and upsells
- [ ] Monthly memberships for members-only posts, events and community
- [ ] Fan email list, with a free download for joining
- [ ] Community safety: reports, review queue, suspensions, data export and deletion
- [ ] Native iPhone and Android apps, with step-by-step guides
- [ ] Landing page with running costs explained, guides and videos

**Release 2**

- [ ] Video courses with lessons that unlock over time, quizzes, certificates and payment plans
- [ ] Paid one-on-one calls with Google Calendar sync
- [ ] Merch, shipped yourself or printed on demand through your own Printful
- [ ] Private analytics: totals only, no tracking cookies, no per-fan trail

## How it works

```mermaid
flowchart LR
    L["Launch button"] --> A["Your AWS account<br/>site, database, storage"]
    A --> S["Setup screen<br/>name, logo, style, Stripe"]
    S --> F["Your fans<br/>web and phone app"]
    F -- "payments" --> P["Your Stripe account"]
    classDef glow fill:#0f1a3a,stroke:#c6f36b,color:#f3f7e0,stroke-width:2px
    class L,A,S,F,P glow
```

1. **Launch.** One button opens AWS's own page and builds your site in your own AWS account.
2. **Set it up.** Add your name, logo, photos, style and social links, connect Stripe, and set a monthly spending limit.
3. **Share it.** Post your link, publish your phone app, and start selling.

Small creators pay a few dollars a month in AWS costs. Nobody in between ever sees your fans, money or content, and nobody can switch your app off.

**Ages.** Every site asks for birth month and year. Fans under 13 can't sign up until real parent approval exists. Teens can buy, and a parent can require approval. Fans under 18 always need parent approval to book a call. No marketing email goes to fans under 13.

---

<p align="center">
  <sub>The code is private while in development.</sub>
</p>
