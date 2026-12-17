<p align="center">
  <img src="docs/assets/ziri-banner.jpg" alt="Ziri the firefly. Your audience. Your data. No algorithm. The open-source, free creator platform." width="100%">
</p>

<p align="center">
  <b>A free, open-source alternative to Kajabi, Stan Store and Patreon.</b><br>
  Your own website and phone apps to sell to fans and run your community.<br>
  Ziri takes no fees: no monthly plan and no cut of your sales. You pay only your own server costs, usually a few dollars a month. Move your fans over in one step, for free.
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
  <a href="#why-ziri">Why Ziri</a> ·
  <a href="#how-it-works">How it works</a> ·
  <a href="#move-to-ziri-in-one-step-for-free">Move to Ziri</a> ·
  <a href="#features">Features</a>
</p>

---

## The problem

As creators grow, their work ends up spread across many apps. Videos are on one, courses on another, and merch, paid posts and the community each live somewhere else. Every app takes its own fee and controls who sees your work.

Your fans have to follow you from app to app, and you never get to know them in one place. Ziri puts all of it in one place that you own.

## Why Ziri

On most platforms you pay every month, and the platform owns your relationship with your fans. With Ziri you run your own copy, in your own AWS account.

| | Typical creator platform | Ziri |
|---|---|---|
| Monthly fee | Yes, and it often rises as you grow | None. You pay only AWS running costs, with a cap you set |
| Cut of your sales | Some platforms take one | None. Payments go straight to your own Stripe |
| Who owns your fans and content | The platform | You |
| Your own phone app | Extra cost, or not offered | Included, listed under your own name |
| Can be shut down or changed under you | Yes | No. It runs in your own account |
| Source code | Closed | Open once released |

### What you pay

Other platforms charge a monthly plan or a share of every sale. Ziri charges nothing. Your only bill is AWS, for the servers your own app uses, at AWS's own prices.

| Fans active in a month | Kajabi plan | Ziri, estimated AWS cost |
|---|---|---|
| 1,000 | $179 a month | About $5 a month |
| 10,000 | $249 a month | About $45 to $70 a month |
| 100,000 | $499 a month | About $260 to $520 a month |

Patreon, Substack and Gumroad take around 10% of what your fans pay. Ziri takes 0%; only the usual card fees from your payment provider apply. Kajabi prices are its monthly plans as of December 2026. Ziri costs are our estimates for launch, with photo and video sharing turned on; they are lowest for adults-only communities and highest when fans post their own videos.

## How it works

### Setup takes about 15 minutes and no coding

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
| 3. Approve | AWS shows what it will build in your account. Press Create | 1 click, then about 10 min of waiting |
| 4. Set up | Open your private setup link. Add your name, logo, photos, colours and social links, paste your Stripe key and set a monthly spending limit | 5 min |
| 5. Share | Put your new link in your bio | Done |

You don't manage servers or write code. Updates are signed by the Ziri project and install with one tap on your setup screen. Security fixes install on their own overnight, and if an update ever fails, your site goes back to how it was. Guides walk you through adding your own domain and publishing your iPhone and Android apps.

**Want a hand? Ask your AI assistant.** Ziri comes with a launch helper that works with the AI assistant you already use, including ChatGPT, Claude, Gemini and Copilot. It walks you through making your AWS account, pressing Launch, adding your domain's email records and setting your spending alert. To see how your launch is going, it gives you short commands to paste into AWS CloudShell, the command window in the AWS website. CloudShell is already signed in as you, so you never need keys. The commands only look at your account and never change it, and you type every password and code yourself.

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

Every part is a pay-as-you-go AWS service. It costs almost nothing when nobody is visiting and scales up on its own when you go viral. No server runs around the clock. Small creators pay a few dollars a month, and the spending limit you set keeps the bill predictable.

Your fans, money and content stay in your own accounts, and nobody else can switch your app off.

**Ages.** Every site asks fans for their birth month and year. Fans under 13 can't sign up until parent approval is built. Teens can buy, and a parent can require approval first. Fans under 18 always need a parent's approval to book a call. Fans under 13 never get marketing email.

## Move to Ziri in one step, for free

*Planned for launch in 2027.*

When Ziri launches, you'll be able to move from the platform you use now in one step. It costs nothing, and your fans come with you.

| What moves | How |
|---|---|
| Your fans | Their accounts and email addresses, with each fan's email choices kept |
| What they bought | Fans keep the downloads, courses and memberships they already paid for |
| Their subscriptions | Where cards can move, paying fans keep paying with nothing to do. Everyone else restarts with one tap, timed so nobody pays twice |
| Your content | Your posts, downloads and courses, lessons included |

**Supported first:** Substack, Patreon, Stan Store, Gumroad, Kajabi, Teachable, Thinkific, Podia and Mailchimp. Any other platform works through a CSV file.

## Features

Everything here comes with the launch in 2027.

- **Your own website and phone apps.** A website plus iPhone and Android apps, listed under your name.
- **Courses.** Sell them one at a time, as a package or series, or inside a membership. Lessons can open up over time, with quizzes, certificates and payment plans.
- **Memberships.** Monthly or yearly, with tiers you choose. Members get the posts, events and boards you mark for them.
- **Sales through your own Stripe.** Downloads, discount codes, add-ons and upsells. The money goes straight to your Stripe account.
- **Your email list.** Automatic emails, sends to chosen groups of fans, scheduled sends, and imports from the tool you use now.
- **A fan community.** Posts, comments, likes and friends. Topic boards, fan search, and fan pages each fan makes their own.
- **Private sessions.** Paid one-on-one video or voice sessions inside your app, so you never share your phone number or email. Fans book and pay, and bookings sync with your Google Calendar. Fits coaching, lessons, therapy and more.
- **Merch.** Ship it yourself, or have it printed on demand through your own Printful account.
- **Events.** Concerts, live streams, meet and greets and drops. Fans tap "I'm going" and see who else is.
- **Private messages.** Friends message each other, encrypted end to end.
- **Live updates.** Screens update on their own. Each fan picks which phone notifications they get.
- **One link for your bio.** A single page that leads fans to everything you offer.
- **Safety tools.** Every photo and video is checked automatically. Fans can report anything, and you work through a review queue. Fans under 13 and fans 13 to 17 have their own rules.
- **Your data stays yours.** Everything lives in your own AWS account. Analytics show totals and the sales each newsletter brings in, with no tracking cookies.


**Status:** in development. Nothing is live yet. Launch is planned for 2027.

## Meet Ziri

Ziri is a little firefly. Every time she starts to shine, someone puts her in a jar. The jar is a platform that owns her light, takes a cut of every glow and decides who sees it. One day she breaks out and finds her own sky, where her light is hers and her friends can always find her.

Ziri the platform gives creators that sky. It's free and open source, and it stays yours.

**Help keep Ziri glowing.** Ziri will always be free. If it helps you, you can make a small donation once donations open, or repost the [Ziri video](https://getziri.com). Both help more creators find it.

---

<p align="center">
  <sub><a href="https://getziri.com">getziri.com</a> · The code is private while in development.</sub>
</p>

