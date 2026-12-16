# Vizhaa: India L10n Program Planner

**When India celebrates, your translation deadlines move.**

Vizhaa (விழா, Tamil for "festival") is a planning tool for localization teams shipping to India. It shows how India's regional festivals affect release dates, linguist capacity and campaign timelines, one language at a time.

Live app: **https://vizhaa.app**

![Vizhaa header](og-image.png)

## Why Vizhaa

Global teams often plan India as a single market. In practice, Pongal, Onam, Durga Puja and Diwali fall on different days across states, and each one takes linguists offline for a different stretch. A release that looks safe on a national calendar can still lose a week in Tamil or Bengali.

Vizhaa turns official 2027 government holiday lists into structured locale data, so localization managers can see that impact early and plan around it.

## What it does

- **Plan a release.** Work backward from a release date, or forward from a start date. Vizhaa shows when each language needs to start, how many linguists it needs and which festivals push the work back.
- **Plan a festival campaign.** Pick a festival, the languages and the assets (push messages, emails, taglines, ads, landing pages, subtitles, voiceover). Vizhaa works back from go-live to a brief date for each asset.
- **Check a date.** See which festival windows a launch or send date lands on, region by region.
- **2027 festival calendar.** 13 festival windows across 11 languages and 10 regions, with three impact layers: Off, Offices closed and Slower.
- **Export.** Download an .ics calendar for Google Calendar or Outlook, or the full dataset as JSON.

## How it works

- **Holidays as locale data.** Regions use ISO 3166-2 codes and languages use BCP 47 tags (ta-IN, ml-IN, bn-IN and more).
- **Official dates only.** Dates come from Government of India and state holiday notifications. No lunar date calculations. Navratri's start date is the one unofficial date and is marked.
- **Native calendars.** Saka dates are shown with the ICU/CLDR `indian` calendar in the browser.
- **Standard calendar files.** The .ics export follows RFC 5545.
- **Capacity model.** Linguists run at full, half or zero capacity depending on the day. US federal holidays apply to US approval steps. Throughput defaults (2,000 words per linguist per day, review at +30%) are starting points, so adjust them to your vendors.

## Languages and regions

Tamil (Tamil Nadu), Malayalam (Kerala), Kannada (Karnataka), Telugu (Andhra Pradesh and Telangana), Marathi (Maharashtra), Gujarati (Gujarat), Hindi (Delhi NCR), Hindi (Bihar and Uttar Pradesh), Bengali (West Bengal), Assamese (Assam) and Urdu.

## Sources

- DoPT O.M. No. 12/2/2023-JCA (16 Jul 2026), Annexure I and II
- CGEWCC Kolkata and CGEWCC Assam, holidays 2027
- Gujarat GAD Notification (4 Nov 2026)
- Tamil Nadu G.O. (Ms.) No. 613 (6 Oct 2026)
- Kerala G.O. (P) No. 22/2026/GAD (18 Oct 2026)

Last verified Dec 5, 2026. Moon-dependent dates can move by a day, so check official lists before making commitments.

## Run it locally

It's a static site with no build step. Open `index.html` in a browser, or upload the folder to any static host.

| File | What it is |
|---|---|
| `index.html` | The app |
| `data.js` | 2027 holiday dataset |
| `logic.js` | Planning logic |
| `vizhaa-logo.svg` | Logo |

## Status

Prototype. Feedback from people who plan localization for India is very welcome.

## Creator

**Kavikuil Sarojini Elangovan**, Localization Manager

Internationalization at Meta · iOS localization at Apple · Unicode CLDR contributor

https://www.linkedin.com/in/kavikuilsarojinie/

## License

© 2026 Kavikuil Sarojini Elangovan. All rights reserved.

The holiday dataset (`data.js` and the JSON export) is licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). You can reuse it with credit to Kavikuil Sarojini Elangovan / vizhaa.app.
