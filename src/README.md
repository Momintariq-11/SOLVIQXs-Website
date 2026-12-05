# What is inside src/

One folder for each item. A folder holds that item's content (`.html`), look (`.css`) and behaviour (`.js`).

This map is written by `python3 tools/build.py` from the first comment in each file: do not edit it by hand.

## Shared by many pages (`shared/`)

### `shared/buttons/`

- [`buttons.css`](shared/buttons/buttons.css): Every button: shapes, colours and the fill that sweeps across on hover

### `shared/content-pages/`

- [`content-pages.css`](shared/content-pages/content-pages.css): Service, city, services, about and not-found pages: lists, cards and questions

### `shared/footer/`

- [`footer.html`](shared/footer/footer.html): FOOTER, on every page: link columns, social buttons, large name and copyright
- [`footer.css`](shared/footer/footer.css): The footer on every page: link columns, social buttons and the large name
- [`footer-name.js`](shared/footer/footer-name.js): The large name at the bottom of every page rises as it comes into view

### `shared/foundations/`

- [`foundations.css`](shared/foundations/foundations.css): Colours, basic page rules and the shared text styles. Change brand colours at the top
- [`shared-helpers.js`](shared/foundations/shared-helpers.js): Small tools and shared names used by the files that follow. Loaded first

### `shared/head/`

- [`head-fonts.html`](shared/head/head-fonts.html): LETTERING from Google Fonts, loaded on the side so the page shows without waiting for it
- [`head-icons.html`](shared/head/head-icons.html): ICONS for browser tabs and phone home screens (the home page lists more sizes in its own file)
- [`head-script-switch.html`](shared/head/head-script-switch.html): Tells browsers not to darken or recolour the site (its dark parts are designed). Marks the page as having script, before it is drawn; takes the mark back if the script fails, or has not arrived after 5 seconds, so nothing stays hidden

### `shared/number-counting/`

- [`counting-numbers.js`](shared/number-counting/counting-numbers.js): The number cards (home "Measures" and the partnership page): the card rises and its numbers count up together. Scrolling back up into it from below finds it finished; it plays again only after it has dropped off the bottom

### `shared/page-wiring/`

- [`page-wiring.js`](shared/page-wiring/page-wiring.js): Runs on every page, last: sizing, scrolling, the top bar, the phone menu, the year and tidy addresses

### `shared/pull-to-reload/`

- [`pull-to-reload.css`](shared/pull-to-reload/pull-to-reload.css): The SX mark that comes down from the top edge while a touch screen is pulled down (script: pull-to-reload.js)
- [`pull-to-reload.js`](shared/pull-to-reload/pull-to-reload.js): Touch screens: pulling the page down at the very top brings out the SX mark. Letting go far enough reloads the page; letting go early, or having no connection, sends the mark back up. The mark takes the top bar's place while it is out

### `shared/reduced-motion/`

- [`reduced-motion.css`](shared/reduced-motion/reduced-motion.css): For visitors who turn motion off: everything shows at once and stays still

### `shared/scrolling/`

- [`menu-link-landings.css`](shared/scrolling/menu-link-landings.css): Where menu links land, so the form and the steps fit on shorter screens
- [`reveal-on-scroll.css`](shared/scrolling/reveal-on-scroll.css): Pieces fading and rising in as they reach the screen (script: reveal-on-scroll.js)
- [`remember-place.js`](shared/scrolling/remember-place.js): After a reload or Back, the page returns to where the visitor was. Browsers try this themselves, but before the page has its final height, so the place can be lost or shifted
- [`reveal-on-scroll.js`](shared/scrolling/reveal-on-scroll.js): Elements with class "rise" come in as they reach the screen and leave again at the top or bottom
- [`smooth-wheel-scroll.js`](shared/scrolling/smooth-wheel-scroll.js): Switched off: it replaced the browser's own wheel and trackpad scrolling, which made the page lag and feel stuck

### `shared/section-headings/`

- [`section-headings.css`](shared/section-headings/section-headings.css): The large faded word and the heading that opens each section
- [`big-section-words.js`](shared/section-headings/big-section-words.js): The large faded word above each section, sized to run almost edge to edge

### `shared/silver-headings/`

- [`silver-headings.css`](shared/silver-headings/silver-headings.css): The large headings on dark backgrounds, in the silver of the logo: light at the top, deeper at the foot

### `shared/top-bar/`

- [`top-bar.html`](shared/top-bar/top-bar.html): TOP BAR, on every page: logo, page names, project button and phone menu button
- [`top-bar.css`](shared/top-bar/top-bar.css): The top bar on every page: logo, page names, project button and the phone menu
- [`menu-highlight.js`](shared/top-bar/menu-highlight.js): Which top bar name shows in green

### `shared/type-scale/`

- [`type-scale.css`](shared/type-scale/type-scale.css): Laptops and larger: one ladder for the home page. Section heading, then line under it, card heading, body, small print. Phones keep their own sizes

## Home page (`pages/home/`)

### `pages/home/`

- [`home.html`](pages/home/home.html): HOME PAGE. Each section has its own folder beside this file; this file holds the search details and their order

### `pages/home/01-welcome-screen/`

- [`welcome-screen.html`](pages/home/01-welcome-screen/welcome-screen.html): WELCOME: letters rise, the X grows and the page is seen through it
- [`welcome-screen.css`](pages/home/01-welcome-screen/welcome-screen.css): Home page welcome: lettering and the growing X, shown once per visit
- [`welcome-screen.js`](pages/home/01-welcome-screen/welcome-screen.js): Home page welcome, "through the X". A click, key or scroll skips it

### `pages/home/02-first-screen/`

- [`first-screen.html`](pages/home/02-first-screen/first-screen.html): FIRST SCREEN: headline, two buttons and the turning service plates (their text is in src/pages/home/02-first-screen/service-plates.js)
- [`first-screen.css`](pages/home/02-first-screen/first-screen.css): Home page, first screen: headline, buttons and the turning service plates
- [`service-plates.js`](pages/home/02-first-screen/service-plates.js): First screen: the turning wheel of service plates. Service names, colours and lines are here

### `pages/home/03-what-we-do/`

- [`what-we-do.html`](pages/home/03-what-we-do/what-we-do.html): WHAT WE DO: one statement; class "soft" is the serif first line, class "hl" the emerald serif last line
- [`what-we-do.css`](pages/home/03-what-we-do/what-we-do.css): Home page "What we do": the dark statement card
- [`what-we-do.js`](pages/home/03-what-we-do/what-we-do.js): The statement is split into words, so each can arrive by itself

### `pages/home/04-approach/`

- [`approach.html`](pages/home/04-approach/approach.html): APPROACH: the four steps
- [`approach.css`](pages/home/04-approach/approach.css): Home page "Approach": the four steps and how they assemble
- [`approach.js`](pages/home/04-approach/approach.js): The four steps arrive as they are scrolled to, and leave again

### `pages/home/05-capabilities/`

- [`capabilities.html`](pages/home/05-capabilities/capabilities.html): CAPABILITIES: one <article> per card. t-soft, t-dark, t-em, t-white, t-deep set its colour; data-art picks its drawing
- [`capabilities.css`](pages/home/05-capabilities/capabilities.css): Home page "Capabilities": the stacked service cards, including every screen size
- [`sample-pictures-boards.css`](pages/home/05-capabilities/sample-pictures-boards.css): Sample pictures: dashboard, website, AI flow, brand and marketing boards
- [`sample-pictures-computers.css`](pages/home/05-capabilities/sample-pictures-computers.css): Sample pictures: Mac and Windows laptops with their software screens
- [`sample-pictures-phones.css`](pages/home/05-capabilities/sample-pictures-phones.css): Sample pictures: phone frames and the app screens inside them
- [`capability-cards.js`](pages/home/05-capabilities/capability-cards.js): Capability cards: sized to the screen, stacked while scrolling, leaning toward the mouse
- [`sample-pictures-boards.js`](pages/home/05-capabilities/sample-pictures-boards.js): Which drawing each capability card shows (ART), and scaling it to the space available
- [`sample-pictures-computers.js`](pages/home/05-capabilities/sample-pictures-computers.js): Drawings of the Mac and Windows laptops and their software screens
- [`sample-pictures-phones.js`](pages/home/05-capabilities/sample-pictures-phones.js): Drawings for the capability cards: icons, plants, phone app screens and device frames. Part of the home page block (see tools/build.py)

### `pages/home/06-work/`

- [`work.html`](pages/home/06-work/work.html): WORK: three buttons switch between KeyStone, Arab Foods (full story in pages/work/arab-foods/) and our own Planner
- [`work.css`](pages/home/06-work/work.css): "Work": project cards and the client review (home and project pages); the two-part cards are also used on "How we work"
- [`work.js`](pages/home/06-work/work.js): Work: the green line moves to the chosen name, without scrolling the page

### `pages/home/07-measures/`

- [`measures.html`](pages/home/07-measures/measures.html): MEASURES: three large cards and two slim ones; the numbers count up (src/shared/number-counting/)
- [`measures.css`](pages/home/07-measures/measures.css): Home page "Measures": three large number cards and two slim ones. --in is the one gap used around and between the cards; a card corner = the big corner minus that gap

### `pages/home/08-founder/`

- [`founder.html`](pages/home/08-founder/founder.html): FOUNDER: the founder's note; class "hl" shows in emerald
- [`founder.css`](pages/home/08-founder/founder.css): Home page "Vision": the founder's note and signature
- [`founder.js`](pages/home/08-founder/founder.js): The founder's note darkens word by word on the way down, stays dark on the way up, and replays on the next visit from above

### `pages/home/09-questions/`

- [`questions.html`](pages/home/09-questions/questions.html): QUESTIONS: one "faq" block per question, one "panel" per tab (also copy changes into the search data in src/pages/home/home.html)
- [`questions.css`](pages/home/09-questions/questions.css): Home page questions: topic tabs and the answers that open
- [`questions.js`](pages/home/09-questions/questions.js): Question topics (the sliding black box) and opening an answer

### `pages/home/10-contact/`

- [`contact.html`](pages/home/10-contact/contact.html): CONTACT: the project form (sending is in src/pages/home/10-contact/contact.js)
- [`contact.css`](pages/home/10-contact/contact.css): Home page contact card and project form
- [`contact.js`](pages/home/10-contact/contact.js): The project form: sent in the background and emailed to us through Web3Forms
- [`sent-animation.js`](pages/home/10-contact/sent-animation.js): When a message is sent: the fields fly into the middle, and the button's arrow flies after them and turns into the tick

### `pages/home/used-by-several-sections/`

- [`section-links.js`](pages/home/used-by-several-sections/section-links.js): Addresses with #section: old names are forwarded, and the page lands once everything has its size
- [`word-by-word-text.js`](pages/home/used-by-several-sections/word-by-word-text.js): Splits the founder note and the statement into words, so each can darken or move by itself

## Other pages (`pages/`)

### `pages/about/`

- [`about.html`](pages/about/about.html): ABOUT: company facts, founder, common questions

### `pages/ai-automation/`

- [`ai-automation.html`](pages/ai-automation/ai-automation.html): SERVICE PAGE: AI automation

### `pages/branding-design/`

- [`branding-design.html`](pages/branding-design/branding-design.html): SERVICE PAGE: branding and design

### `pages/client-satisfaction/`

- [`client-satisfaction.html`](pages/client-satisfaction/client-satisfaction.html): SATISFACTION GOAL: how we work towards happy clients

### `pages/digital-marketing/`

- [`digital-marketing.html`](pages/digital-marketing/digital-marketing.html): SERVICE PAGE: digital marketing

### `pages/how-we-work/`

- [`how-we-work.html`](pages/how-we-work/how-we-work.html): HOW WE WORK: the four steps, what we do and what you do

### `pages/mobile-app-development/`

- [`mobile-app-development.html`](pages/mobile-app-development/mobile-app-development.html): SERVICE PAGE: iPhone and Android apps

### `pages/not-found/`

- [`not-found.html`](pages/not-found/not-found.html): PAGE NOT FOUND, shown for addresses that do not exist

### `pages/partnership/`

- [`partnership.html`](pages/partnership/partnership.html): PARTNERSHIP: how long we stay with a client
- [`partnership.css`](pages/partnership/partnership.css): Partnership page: the counting months card

### `pages/pos-desktop-software/`

- [`pos-desktop-software.html`](pages/pos-desktop-software/pos-desktop-software.html): SERVICE PAGE: Mac and Windows software

### `pages/privacy/`

- [`privacy.html`](pages/privacy/privacy.html): PRIVACY POLICY, ownership and terms
- [`privacy.css`](pages/privacy/privacy.css): Privacy page: contents list and document
- [`privacy.js`](pages/privacy/privacy.js): Privacy page: the contents list follows what is being read

### `pages/response-time/`

- [`response-time.html`](pages/response-time/response-time.html): RESPONSE TIME: the 4 hour first reply

### `pages/saas-web-app-development/`

- [`saas-web-app-development.html`](pages/saas-web-app-development/saas-web-app-development.html): SERVICE PAGE: web apps and SaaS

### `pages/services/`

- [`services.html`](pages/services/services.html): SERVICES: every service on one page

### `pages/software-house-faisalabad/`

- [`software-house-faisalabad.html`](pages/software-house-faisalabad/software-house-faisalabad.html): SEARCH PAGE: software house in Faisalabad

### `pages/software-house-pakistan/`

- [`software-house-pakistan.html`](pages/software-house-pakistan/software-house-pakistan.html): SEARCH PAGE: software house in Pakistan

### `pages/website-development/`

- [`website-development.html`](pages/website-development/website-development.html): SERVICE PAGE: websites

### `pages/work/arab-foods/`

- [`arab-foods.html`](pages/work/arab-foods/arab-foods.html): WORK: the Arab Foods project story

### `pages/work/keystone/`

- [`keystone.html`](pages/work/keystone/keystone.html): WORK: the KeyStone project story
