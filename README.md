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
  <a href="https://getziri.com"><img alt="Launching 2027" src="https://img.shields.io/badge/launching-2027-f3e37a?style=flat-square&labelColor=0f1a3a"></a>
  <img alt="Status: in development" src="https://img.shields.io/badge/status-in%20development-c6f36b?style=flat-square&labelColor=0f1a3a">
  <img alt="License: AGPL-3.0 planned" src="https://img.shields.io/badge/license-AGPL--3.0%20planned-f3e37a?style=flat-square&labelColor=0f1a3a">
  <img alt=".NET 10" src="https://img.shields.io/badge/.NET-10-8fd6e8?style=flat-square&labelColor=0f1a3a">
  <img alt="Runs on AWS" src="https://img.shields.io/badge/runs%20on-your%20own%20AWS-8fd6e8?style=flat-square&labelColor=0f1a3a">
</p>

<h3 align="center"><a href="https://getziri.com">getziri.com</a>: watch the video and get launch news</h3>

<p align="center">
  <a href="https://getziri.com"><img src="docs/assets/ziri-poster.jpg" alt="Watch the Ziri video at getziri.com" width="260"></a>
</p>

<p align="center">
  Download the video to repost:
  <a href="https://getziri.com/media/ziri-vertical.mp4">vertical (TikTok, Reels, Shorts)</a> ·
  <a href="https://getziri.com/media/ziri-landscape.mp4">landscape (YouTube)</a>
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
- [x] Fan profile photos, checked before anyone else sees them
- [x] A command-line tool for the creator to post and run events

**Release 1**

- [ ] Launch button and a friendly setup screen: name, logo, photos, colours, social links
- [ ] "Try it on your computer" mode before launching
- [ ] Creator dashboard on the web and phone
- [ ] Screens that update on their own, and phone alerts each fan chooses
- [ ] Fan search, with a setting to stay out of it
- [ ] Topic boards where fans meet, and fan pages they can make their own
- [ ] One-link page for your bio
- [ ] Stripe checkout: digital downloads, discount codes, checkout add-ons and upsells
- [ ] Star reviews from buyers, and a page where fans see and download what they bought
- [ ] Monthly memberships, with tiers you choose, for members-only posts, events and community
- [ ] Fan email list, with a free download for joining
- [ ] Automatic email series, emails to some fans only, scheduled sends, and importing your list from Mailchimp, Klaviyo, Kajabi or Stan Store
- [ ] Community safety: reporting on every post, comment and profile, a review queue, suspensions, data export and deletion
- [ ] Native iPhone and Android apps, with step-by-step guides
- [ ] Landing page with running costs explained, guides and videos

**Release 2**

- [ ] Video courses sold one at a time, as a package or as a series, with lessons that unlock over time, quizzes, certificates and payment plans
- [ ] Paid one-on-one calls with Google Calendar sync
- [ ] Merch, shipped yourself or printed on demand through your own Printful
- [ ] Private analytics: totals only, no tracking cookies, no per-fan trail, plus the sales each newsletter brings in
- [ ] Optional text messages to fans, paid per message

## How it works

### Setup: about 15 minutes, no coding

```mermaid
flowchart LR
    A["Step 1<br/>Create free accounts<br/>AWS and Stripe"] --> B["Step 2<br/>Press Launch<br/>on the Ziri site"]
    B --> C["Step 3<br/>Approve on AWS's page<br/>AWS builds your site<br/>in about 10 minutes"]
    C --> D["Step 4<br/>Open your setup link<br/>name, logo, photos, colours,<br/>socials, Stripe, spending limit"]
    D --> E["Step 5<br/>Share your link<br/>and start selling"]
    classDef glow fill:#0f1a3a,stroke:#c6f36b,color:#f3f7e0,stroke-width:2px
    linkStyle default stroke:#f3e37a,stroke-width:2px
    class A,B,C,D,E glow
```

| Step | What you do | Time |
|---|---|---|
| 1. Accounts | Sign up for AWS and Stripe, if you don't have them | 5 to 10 min |
| 2. Launch | Press the Launch button on the Ziri site | 1 click |
| 3. Approve | AWS shows what it will build in your account; press Create | 1 click, then about 10 min of waiting |
| 4. Set up | Open your private setup link: add your name, logo, photos, colours and social links, paste your Stripe key, set a monthly spending limit | 5 min |
| 5. Share | Put your new link in your bio | Done |

The Launch button and setup screen are being built for release 1. No servers to manage, nothing to install, no code. Updates arrive as one tap on your setup screen. Optional extras, like your own domain and your iPhone and Android apps, come with step-by-step guides.

### What runs in your own AWS account

```mermaid
flowchart TB
    Fans["Your fans<br/>web and phone app"] --> CDN

    subgraph AWS["Your AWS account"]
        CDN["CloudFront<br/>fast, secure delivery worldwide"]
        API["Lambda<br/>the Ziri app, runs only when used"]
        DB["DynamoDB<br/>fans, posts, events, orders"]
        Files["S3<br/>photos, videos, downloads"]
        Check["Upload checker<br/>screens photos and videos"]
        Mail["SES<br/>sign-in codes and fan email"]
        Cap["Budgets<br/>your monthly spending limit"]
        CDN --> API
        CDN --> Files
        API --> DB
        API --> Mail
        Files --> Check
    end

    API -- "checkout" --> Stripe["Your Stripe account<br/>payments go straight to you"]

    classDef glow fill:#0f1a3a,stroke:#c6f36b,color:#f3f7e0,stroke-width:2px
    linkStyle default stroke:#f3e37a,stroke-width:2px
    classDef outside fill:#0f1a3a,stroke:#8fd6e8,color:#f3f7e0,stroke-width:2px
    class CDN,API,DB,Files,Check,Mail,Cap glow
    class Fans,Stripe outside
    style AWS fill:#16224a,stroke:#f3e37a,color:#f3e37a
```

Every part is a pay-as-you-go AWS service that sits idle at almost no cost when nobody is visiting and grows automatically when you go viral. There is no server running around the clock. Small creators pay a few dollars a month, and the spending limit you set keeps the bill from surprising you.

Nobody in between ever sees your fans, money or content, and nobody can switch your app off.

**Ages.** Every site asks for birth month and year. Fans under 13 can't sign up until real parent approval exists. Teens can buy, and a parent can require approval. Fans under 18 always need parent approval to book a call. No marketing email goes to fans under 13.

## Meet Ziri

Ziri is a little firefly who glows her own way. Every time she starts to shine, someone puts her in a jar: a platform that owns her light, takes a cut of every glow and decides who gets to see it. One day Ziri breaks out and finds her own sky, where her light is hers and her friends can find her anytime.

Ziri, the platform, is that sky for creators: free, open source, and yours to keep.

**Help keep Ziri glowing.** Ziri is free and always will be. If it helps you, you can give a small donation (coming soon), or simply repost the [Ziri video](https://getziri.com). Either one helps more creators find their own sky.

---

<p align="center">
  <sub><a href="https://getziri.com">getziri.com</a> · The code is private while in development.</sub>
</p>
