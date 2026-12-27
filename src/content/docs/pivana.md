---
title: pivana
description: "A self-hosted streaming panel: subscribers, resellers, live channels, films and the servers that deliver them, under your own brand."
---

pivana is the panel behind a streaming service you run yourself. Subscribers, resellers, live channels, films, series and the servers that deliver them are managed in one place, on your servers and under your name.

You get the software: the panel, the streaming server program and the library tools. It comes without channels, films, provider accounts or a viewer app, so you bring your own content and the rights to it.

## What it does

| | |
|---|---|
| Subscribers | Packages, expiry dates, trials and activation codes, with limits on connections, IP addresses and countries for each account |
| Resellers | Resellers and sub-resellers with credits and commissions, in a panel of their own |
| Live channels | Imported from your providers and grouped by country and topic, with your own logos |
| 24/7 channels | Built from your own library, with series in turn, in order or shuffled, and no re-encoding |
| Films and series | Details from TMDB, automatic categories, quality steps up to 2160p, every audio track kept |
| Subtitles | Found on SubDL, Wyzie or OpenSubtitles, checked against the film’s sound, and corrected when the timing is off |
| Servers | Load balancing, health at a glance, and a Drain switch that takes one out of use before an update |
| Staff | More than 30 separate permissions, two-factor login, and an audit log kept for two years |
| Your brand | Your name, colours and logo |
| Languages | English and Arabic, with a right-to-left layout for Arabic |

## Video and players

| | |
|---|---|
| Live sources | HLS or MPEG-TS over HTTP and HTTPS, passed on without re-encoding |
| Films and episodes | Files you upload, turned into HLS without re-encoding the picture. AC-3, E-AC-3 and DTS sound becomes stereo AAC, and text subtitles become WebVTT |
| HEVC and 4K | Passed through as they are, so the viewer’s device has to play them |
| Ways to watch | Xtream-compatible login, M3U playlist, XMLTV guide, MAG/Stalker portal and Enigma2 playlist |
| Tested with | VLC, mpv and an Android player. The MAG portal has not been tried on a real box yet |

## What you need

- **Two servers or more.** One runs the panel and at least one delivers the video. They cannot share a machine, because both use ports 80 and 443.
- **Linux on x86-64**, with Docker and its compose plugin. Debian 12 and Ubuntu 24.04 are good choices. ARM is not supported, and no graphics card is needed.
- **A domain**, with one name for the panel and one for each streaming server. Certificates come from Let’s Encrypt.
- **Disk space and bandwidth** for your own library and viewers. Video traffic is the main running cost.
- **Your own keys** for TMDB and the subtitle services.
- **Someone comfortable with the Linux command line.**
- **The rights to everything you stream.** That responsibility stays with you.

## Running it

- **Install:** a script builds the panel, creates the database and makes the first admin. It is written in Go and React, on PostgreSQL 16, Redis 7 and nginx.
- **Update:** run the same script again. It copies the database first, and one command goes back to the version before. Expect a short interruption.
- **Backup:** the database is copied and encrypted every night, and seven days are kept. Copies can also go to another machine. Keep the backup key somewhere safe, because a backup cannot be opened without it.
- **Monitoring:** optional Prometheus and Grafana dashboards, with alerts to Telegram.
- **Your data:** it stays in the database on your server, and pivana sends no usage data to m314.

## Moving from another panel

- XtreamUI and XUI.ONE database files bring over customers, resellers, packages and content. MAG and Enigma2 boxes are not imported.
- An Xtream login or an M3U file brings over content only.
- Leaving is possible too: customers and reports export as CSV, titles as JSON, and the whole database is yours.

## Connecting your own site

The reseller API lists, creates, extends, switches off and deletes customers with a personal key. Webhooks report when a customer is created, expires or connects, and can be signed.

## What it does not do

Better to know before you pay:

- No payment gateway. Your own billing site can create and extend customers through the API.
- No catch-up, recording or DRM.
- No automatic switch to a backup source. When a source drops, the server reconnects to the same one.
- No viewer app. Your customers use a player they already have, or your own app.
- No light theme.
- Transcoding is off until you turn it on, and it needs a lot of processor power.

## Price

$200 a month. **Launch offer: $150 for each month you pay for by 27 January 2027.** From 28 January the price is $200 for everyone, including customers who joined during the offer.

That covers one installation under one brand. Updates and support by email are included for as long as you subscribe.

## How to get it

Write to [hello@m314.dev](mailto:hello@m314.dev?subject=pivana) and say what you want to run on it, on how many servers. I answer every email, and we settle the setup and the payment there.
