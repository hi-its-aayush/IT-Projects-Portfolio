# IT Projects Portfolio (`projects.aayush.com.au`)

[![Live Site](https://img.shields.io/badge/Live_Site-projects.aayush.com.au-22C55E?style=for-the-badge)](https://projects.aayush.com.au)
[![Part of](https://img.shields.io/badge/Ecosystem-AAYUSH__ACHARYA__OS-adc6ff?style=for-the-badge)](https://aayush.com.au)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)

Hands-on enterprise IT infrastructure lab builds and architectural documentation covering Microsoft 365, Entra ID, Intune MDM, Cisco multi-VLAN 802.1Q topology, Virtual Active Directory with Site-to-Site VPN, and multi-domain DNS routing.

---

## Featured Labs

| Lab | Scope | File |
|---|---|---|
| Microsoft 365 Modern Workplace | Entra ID, Intune MDM, Conditional Access, PowerShell automation | `m365-tenant.html` |
| Multi-VLAN Network Design | Inter-VLAN L3 routing, 802.1Q trunking, Cisco Packet Tracer | `vlan-design.html` |
| Virtual AD & Site-to-Site VPN | Azure VM domain controllers, OUs, GPOs, hybrid VPN | `virtual-ad-vpn.html` |
| Multi-Domain DNS Infrastructure | Live A, CNAME, MX, and HTTPS routing across subdomains | `dns-portfolio.html` |

---

## Repository Structure

```text
IT-Projects-Portfolio/
├── index.html              # Portfolio hub & project cards
├── m365-tenant.html        # M365 & Intune lab write-up
├── vlan-design.html        # Multi-VLAN topology write-up
├── virtual-ad-vpn.html     # Hybrid AD & VPN write-up
├── dns-portfolio.html      # Multi-domain DNS write-up
├── css/
│   └── style.css           # AAYUSH_ACHARYA_OS dark terminal theme
├── js/
│   └── os-shell.js         # Shared OS topbar & Cmd+K command palette
├── favicon.png             # Browser tab icon
├── CNAME                   # Custom domain → projects.aayush.com.au
└── LICENSE                 # MIT License
```

---

## Local Preview

```bash
git clone https://github.com/hi-its-aayush/IT-Projects-Portfolio.git
cd IT-Projects-Portfolio
python3 -m http.server 8000
```

---

## License

Released under the [MIT License](LICENSE).

## Contact

**Aayush Acharya** · [aayush.com.au](https://aayush.com.au) · `aayush.acharya@outlook.com.au`
