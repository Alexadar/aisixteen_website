---
title: Which iPhone apps measure RT60, SPL and RTA? Eight acoustics apps compared
description: RT60, SPL meter and RTA apps for iPhone compared from their own App Store listings: what each measures, where it runs, and one-time purchase or subscription.
date: 2026-11-29
updated: 2027-01-01
answer: For RT60, Studio Six's RT60 app (pink noise through a speaker, ISO 3382 T20/T30), ClapIR (a hand clap) and Overtone Lab (a clap, a sweep or interrupted noise) measure reverberation per their listings. For SPL, NIOSH SLM is the no-cost choice and Decibel X has a watch app. For an RTA, Smaart RTA and AudioTools are the professional names. Overtone Lab puts SPL, RTA, RT60 and loudness in one app bought once.
---

Phone acoustics apps fall into three jobs: a sound level meter (SPL), a real-time analyzer (RTA) that shows level per frequency band, and a reverberation-time meter (RT60). Some apps do one job, a few do all three. This comparison takes each app's own App Store listing, as of 29 November 2026, and records what it measures, where it runs and how you pay. Prices and ratings are left out on purpose. None of these apps turns a phone microphone into a Class 1 meter; see [how to read an SPL meter](/overtone-lab/blog/spl-meter-weighting-leq-calibration/) for what calibration can and cannot fix.

## What does each acoustics app measure?

| App | SPL | RTA / spectrum | RT60 | Platforms (listing compatibility) | Apple Watch | How you pay (per its listing) |
|---|---|---|---|---|---|---|
| [Overtone Lab: Acoustics & RT60](https://apps.apple.com/us/app/id6787524729) | Yes, A/C/Z, Leq, L10/L50/L90 | Yes, octave and 1/3-octave, FFT, spectrogram | Yes, octave and 1/3-octave bands, clap, sweep or file | iPhone, iPad, Mac | Calculators only | One-time purchase, no in-app purchases |
| [AudioTools](https://apps.apple.com/us/app/audiotools-db-sound-audio/id325307477) (Studio Six Digital) | Yes | Yes, RTA and FFT | Not in the base app (an Impulse Response module is sold separately) | iPhone, iPad, Mac | No | Paid app; optional modules as in-app purchases |
| [RT60](https://apps.apple.com/us/app/rt60/id298840320) (Studio Six Digital) | No | Per-band levels while measuring | Yes, 63 Hz to 4 kHz, T20 or T30, pink noise through an amplifier and speaker | iPhone, iPad, Mac | No | One-time purchase, no in-app purchases |
| [SPL Meter](https://apps.apple.com/us/app/spl-meter/id309206756) (Studio Six Digital) | Yes, modelled on an analog meter | No | No | iPhone, iPad, Mac | No | Paid app; "Controls & Ad-Free" in-app purchase |
| [NIOSH Sound Level Meter](https://apps.apple.com/us/app/niosh-sound-level-meter/id1096545820) | Yes, A/C/Z, LAeq, TWA, noise dose | No | No | iPhone | No | No purchases: no ads, no in-app purchases |
| [Decibel X](https://apps.apple.com/us/app/decibel-x-db-sound-level-meter/id448155923) | Yes, A, B, C, Z and ITU-R 468 | Yes | No | iPhone, iPad, Mac | Yes | Free; weekly, monthly or annual membership, plus add-ons |
| [Smaart RTA](https://apps.apple.com/us/app/smaart-rta/id6738144288) | Yes | Yes, RTA and spectrograph, single channel | No (no impulse response) | iPhone, iPad | No | Monthly or annual subscription, or lifetime |
| [ClapIR](https://apps.apple.com/us/app/clapir-acoustics-measurement/id521153051) | No | Frequency response from the clap | Yes, from a hand clap | iPhone, Mac | No | No in-app purchases |

"Mac" means the listing names Mac under Compatibility, often the iPhone or iPad app on an Apple silicon Mac. Overtone Lab's meters run on iPhone, iPad and Mac; on Apple Watch it carries its 26 calculators, not the meters.

## How do you choose an acoustics app?

1. **Name the measurement.** Noise exposure is an SPL job (dBA, Leq, dose). Tuning a PA or finding a resonance is an RTA job. Treating a room is an RT60 job. Buy for the job, not the longest feature list.
2. **For RT60, decide how you will excite the room.** Interrupted pink noise or a sweep through a loudspeaker gives the cleaner decay and is what ISO 3382-2's engineering grade expects. A clap needs no equipment and is fine for a quick check. Studio Six's RT60 needs an amplifier and speaker; ClapIR uses a clap; Overtone Lab does either.
3. **Plan to calibrate.** A phone reads dB relative to full scale until it is calibrated against a reference. Check that the app lets you calibrate each input, and that it supports an external measurement microphone if you need Class 2-like results.
4. **Check how you pay.** Some of these are bought once, one is a no-cost government-lab tool, and the RTA leaders sell subscriptions or modules.

## Where does Overtone Lab fit?

[Overtone Lab: Acoustics & RT60](/overtone-lab/) has seven live meters on the microphone: an SPL meter with A, C and Z weighting, Leq and L10 / L50 / L90; a spectrum analyzer with octave and 1/3-octave RTA, FFT and spectrogram; an RT60 meter that reads reverberation in octave or 1/3-octave bands from a clap, a sweep or an impulse response file and reports EDT, T20 and T30; chromatic and drum tuners; frequency response with THD; and delay and polarity. The Bench shows EBU R128 short-term loudness with true peak. A meter that cannot measure shows no number, and an uncalibrated SPL reading is labelled Uncalibrated. Next to the meters are 26 calculators, from Sabine reverberation and room modes to crossovers and Thiele-Small boxes, so you can predict a room and then measure it. It is bought once and works offline.

## When is another app the better pick?

- **Occupational noise and dose:** NIOSH SLM was validated in NIOSH's acoustics lab and reports TWA and noise dose to NIOSH and OSHA limits, at no cost. For a hearing-conservation check it is the reference choice.
- **Live sound and FOH:** Smaart RTA uses the same RTA algorithms as desktop Smaart, which many system engineers already read. Its listing is clear that it is single-channel only.
- **A modular pro toolkit with Studio Six hardware:** AudioTools pairs with Studio Six's iTestMic and other interfaces and grows by modules.
- **Noise on your wrist:** Decibel X lists an Apple Watch app and exports to the Health app.

Pick Overtone Lab when you want SPL, RTA, RT60 and loudness in one app, bought once, with the room calculators beside them.

Related: [RT60 and room modes](/overtone-lab/blog/rt60-and-room-modes/).

## Frequently asked questions

### Can an iPhone measure RT60?

Yes, with the right app and some care. RT60, ClapIR and Overtone Lab measure reverberation from the microphone. A clap at one position is a quick check; a report-grade measurement averages several source and microphone positions.

### Is a phone SPL meter accurate?

Only as accurate as its calibration and microphone. NIOSH SLM's listing states ±2 dBA with its validated setup and Type 2 performance with an external microphone. Uncalibrated, any phone meter reads relative levels.

### Which acoustics apps have no subscription?

By their listings, Overtone Lab, RT60 and NIOSH SLM have no subscription; AudioTools and SPL Meter are paid apps with optional one-off add-ons. Decibel X and Smaart RTA sell subscriptions; Smaart RTA also offers a lifetime option.

## Sources

App Store listings, US storefront, read on 29 November 2026:

- Overtone Lab: Acoustics & RT60, https://apps.apple.com/us/app/id6787524729
- AudioTools, https://apps.apple.com/us/app/audiotools-db-sound-audio/id325307477
- RT60, https://apps.apple.com/us/app/rt60/id298840320
- SPL Meter, https://apps.apple.com/us/app/spl-meter/id309206756
- NIOSH Sound Level Meter, https://apps.apple.com/us/app/niosh-sound-level-meter/id1096545820
- Decibel X, https://apps.apple.com/us/app/decibel-x-db-sound-level-meter/id448155923
- Smaart RTA, https://apps.apple.com/us/app/smaart-rta/id6738144288
- ClapIR, https://apps.apple.com/us/app/clapir-acoustics-measurement/id521153051
- [ISO 3382-2:2008](https://www.iso.org/standard/36201.html), measurement of reverberation time in ordinary rooms.
