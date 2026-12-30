---
title: MET — My Expense Tracker
description: Track expenses, understand your spending, and plan what comes next with MET for Android.
preview_title: MET
preview_icon: /assets/images/met-icon.png
preview_description: Track expenses, spot spending patterns, and plan for upcoming bills.
features:
  - title: Track your expenses
    icon: 🧾
    screen: add-expense
    alt: Add expense form in MET
    description: Log expenses, income, and transfers. Organize them with accounts, categories, and labels.
    guide: /apps/met/guides/add-an-expense/
    action: Add your first expense
  - title: Understand your spending
    icon: 📊
    screen: insights
    alt: Monthly spending and category breakdown in MET
    description: See where your money goes and compare spending across months.
    guide: /apps/met/guides/compare-monthly-spending/
    action: Compare two months
  - title: Plan for what’s due
    icon: 📅
    screen: scheduled
    alt: Upcoming payments in MET
    description: Keep recurring bills in view and set monthly category budgets.
    guide: /apps/met/guides/review-upcoming-bills/
    action: Review upcoming bills
---
<section class="met-hero wrap"><div><a class="back-link" href="{{ '/apps/' | relative_url }}">← All apps</a><p class="eyebrow"><span class="status-dot"></span> MET FOR ANDROID</p><h1>Know where your <em>money goes.</em></h1><p class="hero-description">Track expenses and income, see your account balances, and plan for bills with MET for Android.</p><div class="hero-actions"><a class="button primary" href="https://play.google.com/store/apps/details?id=com.slayeraj.expensetracker">Get MET on Google Play <span aria-hidden="true">↗</span></a><a class="text-link" href="{{ '/apps/met/features/' | relative_url }}">Explore features</a></div></div>{% include met-screenshot.html screen="home" class="met-hero-screen" loading="eager" sizes="(max-width: 720px) 198px, 270px" alt="MET Home with winter artwork, December spending, budget remaining and demo transactions" %}</section>
<section class="section wrap app-features" aria-labelledby="met-features-title">
  <h2 id="met-features-title">What you can do with MET</h2>
  {% include app-feature-cards.html product="met" %}
</section>
<section class="section wrap" id="features" aria-labelledby="met-feature-pages-title">
  <h2 id="met-feature-pages-title">How MET features work</h2>
  {% include met-feature-cards.html heading="h3" limit=3 %}
  <a class="arrow-link" href="{{ '/apps/met/features/' | relative_url }}">Browse all features <span aria-hidden="true">↗</span></a>
</section>
<section class="wrap closing" id="chatgpt">
  <div>
    <p class="eyebrow">MET Expense Tracker for ChatGPT</p>
    <h2>Ask about your synced records.</h2>
    <p>Find transactions, compare spending, and make updates you approve.</p>
  </div>
  <a class="button primary" href="{{ '/apps/met/chatgpt/' | relative_url }}">Explore MET in ChatGPT <span aria-hidden="true">↗</span></a>
</section>
<section class="showcase-section"><div class="wrap showcase-head"><div><h2>Explore more MET screens</h2></div><span class="showcase-scroll-hint">Scroll to explore →</span></div><div class="showcase-track" tabindex="0" role="region" aria-label="MET app screenshots">{% assign screens = "Account balances|accounts|MET account cards with illustrated bank and wallet scenes and fictional balances;Spending trends|spending-trends|MET spending trends with fictional financial data;Monthly budgets|budgets|MET budget overview with winter artwork and fictional category spending;Transaction history|transactions|MET transaction history with fictional financial data;Transaction editor|transaction-editor|MET transaction editor with fictional financial data" | split: ";" %}{% for entry in screens %}{% assign parts = entry | split: "|" %}<figure class="showcase-item">{% assign screen_id = parts[1] %}{% assign screen_alt = parts[2] %}{% include met-screenshot.html screen=screen_id alt=screen_alt sizes="(max-width: 720px) 70vw, 315px" %}<figcaption><span>{{ parts[0] }}</span><span>MET for Android</span></figcaption></figure>{% endfor %}</div><p class="wrap showcase-note">Captured in MET 9.0 with fictional demo data. Features can vary by app version and settings.</p></section>
<section class="section wrap faq"><div><h2>Learn MET step by step</h2></div><div class="guide-grid">{% assign guides = site.guides | where: 'series', 'everyday' | sort: 'tutorial_order' %}{% for guide in guides limit:3 %}<a class="guide-card" href="{{ guide.url | relative_url }}"><span class="guide-meta">{{ guide.category }} · {{ guide.reading_time }} min</span><h3>{{ guide.title }}</h3><p>{{ guide.description }}</p><span class="read-guide">Read guide ↗</span></a>{% endfor %}<a class="arrow-link" href="{{ '/apps/met/guides/' | relative_url }}">Browse all guides ↗</a></div></section>
<section class="wrap closing"><div><h2>Start tracking with MET</h2></div><a class="button primary" href="https://play.google.com/store/apps/details?id=com.slayeraj.expensetracker">Get MET for Android ↗</a></section>
<nav class="wrap met-legal-links" aria-label="MET legal information"><a href="{{ '/apps/met/privacy/' | relative_url }}">Privacy policy</a><a href="{{ '/apps/met/terms/' | relative_url }}">Terms of Service</a><a href="{{ '/apps/met/account-data-deletion/' | relative_url }}">Account &amp; data deletion</a></nav>
