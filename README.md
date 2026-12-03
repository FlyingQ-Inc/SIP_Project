# Caleb Quisenberry's Technical Portfolio

The homepage features [SiteTrac](https://flyingq-inc.github.io/SIP_Project/sitetrac.html) and [Ghost Route](https://flyingq-inc.github.io/SIP_Project/ghost-route.html). [Field Work](https://flyingq-inc.github.io/SIP_Project/projects.html) covers telecom projects, and the [Academic Portfolio](https://flyingq-inc.github.io/SIP_Project/academic.html) brings together the UAT Boards, SIP, and references. Existing academic and game URLs are unchanged.

## Ghost Route web build

Ghost Route, formerly Skythread, is a strategy game in active development. The Last Uplink is its first playable mission and the chapter used for the class project. The Godot 4.7.2 web release stays in `skythread/` so existing play links and installed browser apps keep working. Only runtime export files are published here.

## Intelligent Tower Mounted Distribution Node

**Student Innovation Project (SIP)**

**Author:** Caleb Quisenberry  
**University:** University of Advancing Technology (UAT)  
**Programs:** Network Engineering and Cybersecurity  
**SIP subject matter expert:** Professor Aaron Rodriguez  
**Current status:** Working off-tower monitoring and notification prototype demonstrated and tested on November 22, 2026

This repository publishes my SIP documentation alongside my UAT Boards portfolio and selected professional projects. The SIP is based on real fixed wireless deployment problems: distributing fiber and DC power to tower-mounted equipment and identifying individual power faults without unnecessary diagnostic visits.

## Website and videos

- [Home](https://flyingq-inc.github.io/SIP_Project/index.html)
- [SIP documentation and revised brief](https://flyingq-inc.github.io/SIP_Project/sip.html)
- [Boards overview](https://flyingq-inc.github.io/SIP_Project/boards.html)
- [Network Engineering objectives](https://flyingq-inc.github.io/SIP_Project/network-engineering.html)
- [Network Security objectives](https://flyingq-inc.github.io/SIP_Project/network-security.html)
- [Projects](https://flyingq-inc.github.io/SIP_Project/projects.html)
- [Final five-minute SIP409 Showcase video](https://youtu.be/rCdH1X6FsqE)
- [Final SIP409 Showcase MP4 — direct playback and download](https://flyingq-inc.github.io/SIP_Project/assets/videos/SIP409_cquisenberry_5minVid.mp4)
- [Working prototype technical walkthrough](https://youtu.be/4rTvz5r6Yhw)
- [Photograph of completed prototype enclosure](assets/sip-evidence/completed-monitoring-enclosure.svg)
- [Earlier SIP brief video](https://youtu.be/cqMiUOfy-Ek)

**SIP409 Showcase:** The separate five-minute faculty presentation is published on [YouTube](https://youtu.be/rCdH1X6FsqE) and embedded directly on the [SIP webpage](https://flyingq-inc.github.io/SIP_Project/sip.html#sip-showcase). The longer prototype technical walkthrough is supporting evidence and remains available separately.

SiteTrac and Ghost Route launch in new browser tabs so the portfolio stays open. Project information, academic evidence, and other navigation still open in the current tab.

## Showcase media

The finished five-minute SIP409 presentation is hosted on YouTube: https://youtu.be/rCdH1X6FsqE. It is embedded on the SIP webpage. A [GitHub-hosted MP4](https://flyingq-inc.github.io/SIP_Project/assets/videos/SIP409_cquisenberry_5minVid.mp4) is also available for direct playback and download from the Showcase section. The original local recording `SIP409_cquisenberry_5minVid.mp4` remains available in the SIP coursework folder for archiving and editing. The Showcase YouTube URL is the submission link for the SIP409 faculty presentation.

The MP4 runs **4:37.3** and is **47.64 MiB** (49,949,218 bytes), at **1920×1080, 60 fps, 16:9**. It preserves the original H.264 video without re-encoding, uses 128 kbps AAC stereo audio, and includes faststart for web playback. The original local recording is unchanged.

## Problem and innovation

Fixed wireless sites may require separate fiber and DC power cables for each tower-mounted base node. As more equipment is installed, cabling and troubleshooting become more complex.

The project joins two related developments:

1. **Modular power and fiber distribution:** Two previously field-deployed iterations provided fiber distribution, then DC power distribution and protection closer to the radios. In the second iteration, the design eliminated the need for up to six individual copper runs along the full tower span.
2. **Circuit monitoring and remote notifications:** A newly assembled, off-tower low-voltage prototype detects circuit faults and recoveries, sends LoRaWAN telemetry, logs it locally, and generates email notifications.

The distribution installations demonstrate the physical tower concept. The off-tower monitoring prototype demonstrates the new telemetry and notification subsystem. They should not be mistaken for a single fully integrated, production-ready installation.

## Completed monitoring prototype

The prototype monitors **Incoming**, **Load 1**, and **Load 2** with three INA219 voltage/current sensors attached by I²C to an Arduino MKR WAN 1310.

```text
Three INA219 sensors -> I2C -> Arduino MKR WAN 1310
  -> LoRaWAN -> RAK gateway (built-in network server)
  -> direct Ethernet / MQTT -> Python monitoring service
  -> SQLite records -> Gmail SMTP -> notification recipient
```

### Implemented design

| Component | Implementation |
| --- | --- |
| Sensors | Three INA219 devices at I²C addresses 0x40, 0x41, 0x44 |
| Controller | Arduino MKR WAN 1310 |
| Fault/recovery detection | A change is confirmed after three qualifying samples |
| Radio | US915 sub-band 2, channels 8–15 and 65, OTAA, LoRaWAN Class A |
| Telemetry | 28-byte port-10 payload with voltage, current, status, boot ID, sequence, and uptime |
| Heartbeat | Every 60 seconds, plus event-driven circuit state changes |
| Local forwarding | Gateway built-in server to Ethernet/MQTT, port 1883, QoS 1 |
| Receiver | Python service with SQLite persistence, notification queue, reconnect handling, duplicate-alert suppression |
| Email transport | Gmail SMTP, port 587, authenticated with certificate-verified STARTTLS |
| Power arrangement | UPS supports monitoring during the demonstrated input-power interruption |

The LoRaWAN server is local to the gateway and does not require a cloud LoRaWAN service for radio telemetry. Delivering email still requires the receiving computer to have an internet connection.

## Final prototype demonstration and test evidence

On November 22, 2026, all three physical fault and recovery tests passed, and alert emails were received. The email exports document the following **separate** fault and normal-state records:

| Monitored circuit | Fault voltage | Normal-state voltage |
| --- | --- | --- |
| Incoming | 5.57 V | 11.89 V |
| Load 1 | 5.58 V | 11.89 V |
| Load 2 | 5.56 V | 11.88 V |

The recorded normal-state emails have earlier timestamps than the fault emails. These particular PDF records therefore must **not** be interpreted as a chronological fault-then-recovery sequence. A further message documented loss of monitoring data for at least three minutes and thirty seconds.

### PDF notification records

These seven public PDF files are **redacted reproductions transcribed from the received Gmail PDF exports**, not byte-for-byte copies of the original Gmail printouts. They preserve the reported status, readings, time, and event ID while omitting personal Gmail addresses and private message URLs.

| Notification | PDF record |
| --- | --- |
| Incoming fault, event 29 | [Open PDF](assets/sip-evidence/incoming-fault.pdf) |
| Incoming normal state, event 26 | [Open PDF](assets/sip-evidence/incoming-restored.pdf) |
| Load 1 fault, event 30, marked FORMAT PREVIEW in source | [Open PDF](assets/sip-evidence/load-1-fault-format-preview.pdf) |
| Load 1 normal state, event 27 | [Open PDF](assets/sip-evidence/load-1-restored.pdf) |
| Load 2 fault, event 31 | [Open PDF](assets/sip-evidence/load-2-fault.pdf) |
| Load 2 normal state, event 28 | [Open PDF](assets/sip-evidence/load-2-restored.pdf) |
| Monitoring connection lost, event 32 | [Open PDF](assets/sip-evidence/monitor-connection-lost.pdf) |

The source Gmail exports also contain private message-specific URLs; those are intentionally omitted from the public reproductions.

## Security and limitations

The functional prototype demonstrates monitoring and notification, **not electrical protection**. Its 12V sensing hardware is not suitable for direct connection to -48V telecommunications circuits. Production use would need appropriately rated sensing hardware, power protection, physical and environmental validation, and reliability testing.

LoRaWAN uses OTAA session security, but the present direct-Ethernet MQTT link uses port 1883 **without encryption or broker authentication**. Restrict access to the demonstration network. A production deployment would require MQTT TLS, authentication, topic permissions, hardened gateway access, and separate device credentials. Outage alerting also depends on gateway, laptop, network, queue, and email service availability.

No SMTP passwords, radio application keys, private environment files, local logs, or raw monitoring databases are included in the public website.

## Website structure

| Path | Purpose |
| --- | --- |
| `index.html` | Technical portfolio home |
| `sip.html` | Updated SIP overview, working demonstration, test results, revised brief, and email evidence |
| `boards.html` | Boards portfolio overview |
| `network-engineering.html` | Network Engineering objectives and evidence |
| `network-security.html` | Network Security objectives and evidence |
| `projects.html` | Selected technical and professional projects |
| `links.html` | References and resources |
| `contact.html` | Contact information |
| `assets/sip-evidence/` | Public redacted notification PDFs |
| `site.js` | Shared navigation; standard same-tab link behavior |
| `style.css` | Shared responsive styling |

The static website publishes through GitHub Pages from `main`. Earlier photographs, diagrams, and presentations remain available as an archive of the project's evolution. Older solar and cellular concepts are historical and do not represent the final Arduino / LoRaWAN implementation.

## Contact

[LinkedIn](https://www.linkedin.com/in/caleb-quisenberry-611b11b3) · [GitHub repository](https://github.com/FlyingQ-Inc/SIP_Project)
