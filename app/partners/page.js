'use client';
import { useState } from "react";

const C = {
  primary: "#1B8E4A", primaryLight: "#24A85A", primaryDark: "#146B38",
  accent: "#2ECC71", gold: "#D4A843",
  bg: "#080C0A", bgCard: "#0D1210", bgLight: "#111916",
  text: "#F0F4F1", textMuted: "rgba(240,244,241,0.5)", textFaint: "rgba(240,244,241,0.3)",
  border: "rgba(27,142,74,0.15)", borderFaint: "rgba(240,244,241,0.06)",
};

const Icons = {
  Plane: ({ size = 24, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
    </svg>
  ),
  MapPin: ({ size = 24, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" />
    </svg>
  ),
  Globe: ({ size = 24, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" />
    </svg>
  ),
  Users: ({ size = 24, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  Tv: ({ size = 24, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="15" x="2" y="7" rx="2" ry="2" /><polyline points="17 2 12 7 7 2" />
    </svg>
  ),
  Trophy: ({ size = 24, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" /><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
      <path d="M4 22h16" /><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 19.24 7 20v2h10v-2c0-.76-.85-1.25-2.03-1.79C14.47 17.98 14 17.55 14 17v-2.34" />
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
    </svg>
  ),
  ArrowLeft: ({ size = 24, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 19-7-7 7-7" /><path d="M19 12H5" />
    </svg>
  ),
  Mail: ({ size = 24, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  ),
};

export default function PartnersPage() {
  const tiers = [
    {
      name: "Title Partner", price: "Custom", color: C.gold,
      perks: ["Exclusive naming rights for the full WPC Series", "Logo on all event materials, jerseys & courts across 32 events", "Primary brand placement on Pickleball Stream TV", "VIP hospitality suites at all events", "Co-branded travel packages (flights + hotels)", "Dedicated social media content calendar", "First right of refusal for 2027 season"],
    },
    {
      name: "Official Airline Partner", price: "Exclusive", color: C.primary,
      perks: ["Exclusive airline partnership across 32 international events", "Co-branded flight booking portal for WPC travelers", "Airport lounge activations at key hub airports", "In-flight content featuring WPC highlights", "Loyalty program integration (miles for players)", "Branded boarding passes at WPC events", "Logo on all travel-related communications"],
    },
    {
      name: "Official Hotel Partner", price: "Exclusive", color: C.primary,
      perks: ["Preferred hotel partner at every WPC destination", "Room block agreements across 32 events (5,000+ room nights)", "Player hospitality suites and welcome packages", "Loyalty point tie-ins for WPC participants", "Branded check-in experience at events", "Co-created destination content", "Logo on all accommodation-related communications"],
    },
  ];

  const impactNumbers = [
    { num: "32", label: "Events", detail: "per year across Asia, Europe, Africa" },
    { num: "60K+", label: "Registered Players", detail: "and growing 40% year-over-year" },
    { num: "20+", label: "Countries", detail: "across 4 continents" },
    { num: "5-7", label: "Avg. Nights", detail: "per event per traveler" },
    { num: "70%", label: "International", detail: "players traveling cross-border" },
    { num: "35-65", label: "Age Range", detail: "high disposable income demographic" },
    { num: "160K+", label: "Est. Room Nights", detail: "generated annually" },
    { num: "50K+", label: "Flights Booked", detail: "international routes per season" },
  ];

  return (
    <div style={{ fontFamily: "'Outfit', sans-serif", background: C.bg, color: C.text, minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=DM+Serif+Display:ital@0;1&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
      `}</style>

      {/* Nav */}
      <nav style={{
        padding: "20px 40px", display: "flex", justifyContent: "space-between", alignItems: "center",
        borderBottom: `1px solid ${C.borderFaint}`,
      }}>
        <a href="/" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none", color: C.textMuted, fontSize: 13, fontWeight: 500 }}>
          <Icons.ArrowLeft size={16} color={C.textMuted} /> Back to WPC Series
        </a>
        <div style={{ fontWeight: 800, fontSize: 20, letterSpacing: 2 }}>
          <span style={{ color: C.primary }}>WPC</span> <span style={{ fontWeight: 400, letterSpacing: 4, fontSize: 13 }}>PARTNERSHIPS</span>
        </div>
        <a href="mailto:partnerships@wpc-series.com" style={{
          display: "flex", alignItems: "center", gap: 6, textDecoration: "none",
          color: "white", background: C.primary, padding: "10px 20px", borderRadius: 6,
          fontSize: 12, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase",
        }}>
          <Icons.Mail size={14} color="white" /> Contact Us
        </a>
      </nav>

      {/* Hero */}
      <section style={{
        padding: "100px 40px 80px", textAlign: "center", position: "relative",
        background: "radial-gradient(ellipse at 50% 0%, rgba(27,142,74,0.1) 0%, transparent 60%)",
      }}>
        <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: 4, textTransform: "uppercase", color: C.gold, marginBottom: 16 }}>
          Partnership Opportunities 2026
        </div>
        <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(36px, 6vw, 64px)", lineHeight: 1.1, marginBottom: 20 }}>
          Reach a Global Community<br />
          <span style={{ color: C.primary }}>That Never Stops Travelling</span>
        </h1>
        <p style={{ fontSize: 18, color: C.textMuted, maxWidth: 650, margin: "0 auto 40px", lineHeight: 1.7, fontWeight: 300 }}>
          The WPC Series moves 60,000+ players across 20+ countries every year.
          They fly internationally, stay 5-7 nights per event, and represent one of sport's
          most affluent and engaged demographics.
        </p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <a href="#tiers" style={{
            background: C.primary, color: "white", padding: "16px 32px", borderRadius: 8,
            textDecoration: "none", fontSize: 14, fontWeight: 600, letterSpacing: 1.5, textTransform: "uppercase",
          }}>View Partnership Tiers</a>
          <a href="mailto:partnerships@wpc-series.com" style={{
            background: "transparent", color: C.text, padding: "16px 32px", borderRadius: 8,
            textDecoration: "none", fontSize: 14, fontWeight: 500, letterSpacing: 1.5, textTransform: "uppercase",
            border: `1px solid ${C.borderFaint}`,
          }}>Request Media Kit</a>
        </div>
      </section>

      {/* Impact Numbers */}
      <section style={{ padding: "60px 40px 80px" }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: 4, textTransform: "uppercase", color: C.primary, marginBottom: 10 }}>The WPC Effect</div>
          <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 36 }}>Numbers That Move Brands</h2>
        </div>
        <div style={{
          maxWidth: 1000, margin: "0 auto",
          display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16,
        }}>
          {impactNumbers.map((item, i) => (
            <div key={i} style={{
              background: "linear-gradient(160deg, rgba(27,142,74,0.06), rgba(27,142,74,0.01))",
              border: `1px solid ${C.borderFaint}`, borderRadius: 12, padding: "28px 20px", textAlign: "center",
            }}>
              <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 38, color: C.primary, lineHeight: 1, marginBottom: 6 }}>{item.num}</div>
              <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: 0.5, marginBottom: 4 }}>{item.label}</div>
              <div style={{ fontSize: 12, color: C.textFaint, lineHeight: 1.4 }}>{item.detail}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Why WPC */}
      <section style={{
        padding: "80px 40px", borderTop: `1px solid ${C.borderFaint}`, borderBottom: `1px solid ${C.borderFaint}`,
        background: `linear-gradient(180deg, ${C.bg}, ${C.bgLight}, ${C.bg})`,
      }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: 4, textTransform: "uppercase", color: C.primary, marginBottom: 10 }}>Why WPC</div>
            <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 36 }}>The Perfect Audience for Travel Brands</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
            {[
              { icon: "Plane", title: "They Fly", desc: "70% of WPC participants travel internationally for events. Average 3-5 international flights per year just for pickleball — plus personal travel." },
              { icon: "MapPin", title: "They Stay", desc: "5-7 nights average per event. Premium accommodations preferred. Players often extend stays for tourism — turning 5 nights into 10." },
              { icon: "Users", title: "They're Affluent", desc: "Ages 35-65 with high disposable income. Professional backgrounds. They travel with partners, families, and friend groups — multiplying every booking." },
              { icon: "Globe", title: "They're Loyal", desc: "WPC players return season after season. 60% attend 3+ events per year. A hotel or airline partnership becomes part of their annual routine." },
              { icon: "Tv", title: "They're Visible", desc: "Pickleball Stream TV, social media, event photography — your brand reaches far beyond the court through the most engaged community in racquet sports." },
              { icon: "Trophy", title: "They're Growing", desc: "Pickleball is the world's fastest-growing sport. WPC registrations up 40% year-over-year. Early partners lock in a category that's about to explode." },
            ].map((item, i) => {
              const IconComp = Icons[item.icon];
              return (
                <div key={i} style={{
                  background: "linear-gradient(160deg, rgba(27,142,74,0.05), rgba(27,142,74,0.01))",
                  border: `1px solid ${C.borderFaint}`, borderRadius: 14, padding: 28,
                }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 10, marginBottom: 16,
                    background: "rgba(27,142,74,0.08)", border: `1px solid ${C.border}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    {IconComp && <IconComp size={22} color={C.primary} />}
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>{item.title}</div>
                  <div style={{ fontSize: 14, color: C.textMuted, lineHeight: 1.65 }}>{item.desc}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Partnership Tiers */}
      <section id="tiers" style={{ padding: "80px 40px" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: 4, textTransform: "uppercase", color: C.primary, marginBottom: 10 }}>Partnership Tiers</div>
          <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 36 }}>Exclusive Opportunities</h2>
          <p style={{ fontSize: 16, color: C.textMuted, maxWidth: 500, margin: "12px auto 0" }}>
            Limited to one partner per category — ensuring maximum visibility and exclusivity.
          </p>
        </div>
        <div style={{
          maxWidth: 1000, margin: "0 auto",
          display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20,
        }}>
          {tiers.map((tier, i) => (
            <div key={i} style={{
              background: "linear-gradient(160deg, rgba(27,142,74,0.06), rgba(27,142,74,0.01))",
              border: `1px solid ${i === 0 ? "rgba(212,168,67,0.3)" : C.borderFaint}`,
              borderRadius: 16, padding: "32px 28px", position: "relative", overflow: "hidden",
            }}>
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, ${tier.color}, transparent)` }} />
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: tier.color, marginBottom: 8 }}>
                {tier.name}
              </div>
              <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 28, marginBottom: 20 }}>{tier.price}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {tier.perks.map((perk, j) => (
                  <div key={j} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                    <div style={{ minWidth: 6, height: 6, borderRadius: "50%", background: tier.color, marginTop: 6 }} />
                    <span style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.5 }}>{perk}</span>
                  </div>
                ))}
              </div>
              <a href="mailto:partnerships@wpc-series.com" style={{
                display: "block", textAlign: "center", marginTop: 24, padding: "12px 20px",
                border: `1px solid ${tier.color}`, borderRadius: 8, textDecoration: "none",
                color: tier.color, fontSize: 12, fontWeight: 600, letterSpacing: 1.5, textTransform: "uppercase",
              }}>
                Inquire Now
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{
        padding: "80px 40px", textAlign: "center",
        background: "radial-gradient(ellipse at 50% 100%, rgba(27,142,74,0.08) 0%, transparent 60%)",
        borderTop: `1px solid ${C.borderFaint}`,
      }}>
        <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 36, marginBottom: 16 }}>
          Ready to Reach the World?
        </h2>
        <p style={{ fontSize: 16, color: C.textMuted, maxWidth: 500, margin: "0 auto 32px", lineHeight: 1.7 }}>
          Let's discuss how your brand can become part of the world's largest pickleball tournament series.
        </p>
        <a href="mailto:partnerships@wpc-series.com" style={{
          display: "inline-flex", alignItems: "center", gap: 10,
          background: C.primary, color: "white", padding: "18px 40px", borderRadius: 8,
          textDecoration: "none", fontSize: 15, fontWeight: 600, letterSpacing: 1.5, textTransform: "uppercase",
        }}>
          <Icons.Mail size={18} color="white" />
          partnerships@wpc-series.com
        </a>
      </section>

      {/* Footer */}
      <footer style={{ padding: "30px 40px", borderTop: `1px solid ${C.borderFaint}`, textAlign: "center" }}>
        <p style={{ fontSize: 12, color: C.textFaint }}>© 2026 World Pickleball Championship Series. All rights reserved.</p>
      </footer>
    </div>
  );
}
