import { describe, it, expect } from "vitest";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = join(process.cwd(), "src");

function read(rel) {
  return readFileSync(join(root, rel), "utf8");
}

describe("API landing structure (gating)", () => {
  it("App mounts LandingPage section tree, not only LegacyLanding", () => {
    const app = read("App.jsx");
    expect(app).toMatch(/LandingPage/);
    expect(app).not.toMatch(/LegacyLanding/);
    expect(app).not.toMatch(/bootstrapLandingFx/);
    expect(app).toMatch(/api-page\.css/);
  });

  it("LandingPage follows 17track API section order", () => {
    const lp = read("components/LandingPage.jsx");
    for (const name of [
      "Topbar",
      "Hero",
      "TrustBand",
      "CoverageBand",
      "Enterprise",
      "FedExOfficial",
      "DataOperations",
      "AiIntelligence",
      "HowItWorks",
      "UseCases",
      "IntegrationTogether",
      "Credentials",
      "ExploreMore",
      "BottomCta",
      "Footer",
      "ProductDock",
    ]) {
      expect(lp).toContain(name);
      const sectionPath =
        name === "Topbar" || name === "Footer" || name === "ProductDock"
          ? `components/layout/${name}.jsx`
          : `components/sections/${name}.jsx`;
      expect(existsSync(join(root, sectionPath))).toBe(true);
    }
    // Applications 段 2026-09-21 下线：内容并入 Use Cases
    expect(lp).not.toMatch(/Applications/);
    // tracking-only sections must not drive this page
    // BrandsSay 2026-09-10 再撤：CoverageBand 上移替换
    expect(lp).not.toMatch(/ImpactBand|FeaturesSection|AiLab|BrandsSay/);
    expect(lp.indexOf("Hero")).toBeLessThan(lp.indexOf("TrustBand"));
    expect(lp.indexOf("TrustBand")).toBeLessThan(lp.indexOf("CoverageBand"));
    expect(lp.indexOf("CoverageBand")).toBeLessThan(lp.indexOf("Enterprise"));
    expect(lp.indexOf("Enterprise")).toBeLessThan(lp.indexOf("FedExOfficial"));
    expect(lp.indexOf("FedExOfficial")).toBeLessThan(lp.indexOf("DataOperations"));
    expect(lp.indexOf("DataOperations")).toBeLessThan(lp.indexOf("AiIntelligence"));
    expect(lp.indexOf("AiIntelligence")).toBeLessThan(lp.indexOf("HowItWorks"));
    expect(lp.indexOf("HowItWorks")).toBeLessThan(lp.indexOf("UseCases"));
    expect(lp.indexOf("UseCases")).toBeLessThan(lp.indexOf("IntegrationTogether"));
    expect(lp.indexOf("Credentials")).toBeLessThan(lp.indexOf("ExploreMore"));
    expect(lp.indexOf("ExploreMore")).toBeLessThan(lp.indexOf("BottomCta"));
  });

  it("TrustBand is a static two-row logo grid, not a marquee", () => {
    const tb = read("components/sections/TrustBand.jsx");
    expect(tb).toMatch(/logos-row/);
    expect(tb).toMatch(/Trusted by 100,000\+ brands and businesses/);
    expect(tb).not.toMatch(/aria-hidden/);
    expect(tb).not.toMatch(/logos-scroll/);
    expect(tb).not.toMatch(/shopify\.svg|shein\.svg|temu\.svg/i);
    const css = read("styles/landing.css");
    expect(css).toMatch(/\.logos-row \{[\s\S]*?grid-template-columns: repeat\(6/);
    expect(css).toMatch(/\.trust-copy \{[\s\S]*?text-align: center/);
    expect(css).not.toMatch(/@keyframes logos-scroll/);
  });

  it("Hero copy matches 17track API hero", () => {
    const hero = read("components/sections/Hero.jsx");
    expect(hero).toMatch(/Global Shipment Tracking API/);
    expect(hero).toMatch(/Accurate,\s*(<span[^>]*>)?Reliable/);
    expect(hero).toMatch(/Start My Free Trial/);
    expect(hero).toMatch(/Monthly Shipment Volume/);
    expect(hero).toMatch(/4,000\+/);
    expect(hero).toMatch(/No credit card required/);
    expect(hero).toMatch(/className=\"api-s1 hero\"|className=\{?[\"']api-s1 hero/);
  });

  it("Use Cases hub matches webgl-demo layout + exploded scene", () => {
    const visuals = read("components/visuals/ApiDomVisuals.jsx");
    expect(visuals).toMatch(/UseCasesStage/);
    expect(visuals).toMatch(/iso-hub-webgl|createIsoHubWebGL/);
    expect(visuals).toMatch(/api-iso-host|api-hub--webgl/);
    expect(visuals).not.toMatch(/static\.17track\.net/);
    expect(read("fx/modules/iso-hub-webgl.js")).toMatch(/createIsoHubWebGL|three/);
    expect(read("fx/modules/iso-hub-webgl.js")).toMatch(/TERM_SCRIPT|carrierOrbit|setProgress/);
    const uc = read("components/sections/UseCases.jsx");
    expect(uc).toMatch(/UseCasesStage/);
    expect(uc).toMatch(/api-s2-sticky|api-s2-copy|api-s2-line/);
    expect(uc).toMatch(/api-s2-progress|api-uc-progress-fill/);
    expect(uc).toMatch(/Various.*Use Cases|api-s2-title/);
    expect(read("components/sections/Hero.jsx")).not.toMatch(/API_IMG|\.jpg|\.png/);
  });

  it("core content sections use original 17track wording", () => {
    expect(read("components/sections/UseCases.jsx")).toMatch(/One Solution/);
    expect(read("components/sections/HowItWorks.jsx")).toMatch(/From Tracking Data to Real-Time Visibility/);
    expect(read("components/sections/HowItWorks.jsx")).toMatch(/IllusSignupPanel/);
    expect(read("components/sections/HowItWorks.jsx")).toMatch(/Step 4/);
    expect(read("components/sections/HowItWorks.jsx")).toMatch(/text: \"Register\"/);
    expect(read("components/sections/DataOperations.jsx")).toMatch(/Turn Complex Tracking Data/);
    expect(read("components/sections/DataOperations.jsx")).toMatch(/into Usable Intelligence/);
    expect(read("components/sections/DataOperations.jsx")).toMatch(/9\+30/);
    expect(read("components/sections/DataOperations.jsx")).toMatch(/api-s4-board/);
    expect(read("components/sections/DataOperations.jsx")).toMatch(/idx: \"01\"/);
    /* 2026-08-31 Park：[01]-[04] 序号换线性 SVG icon（hover 动画），断言同步 */
    expect(read("components/sections/DataOperations.jsx")).toMatch(/COPY_ICONS/);
    expect(read("components/sections/DataOperations.jsx")).toMatch(/api-s4-ico/);
    expect(read("components/sections/DataOperations.jsx")).not.toMatch(/api-s4-rail|--s4-x|data-s4-dir/);
    const s4 = read("components/sections/DataOperations.jsx");
    expect(s4).not.toMatch(/Contact Us/);
    expect(s4).not.toMatch(/api-s4-cta/);
    expect(s4).not.toMatch(/api-btn-primary/);
    expect(s4).not.toMatch(/onPick|onHold|aria-current/);
    expect(s4).toMatch(/Start Free/);
    expect(s4).toMatch(/#free-trial/);
    expect(s4).toMatch(/btn-switch/);
    expect(read("components/sections/UseCases.jsx")).toMatch(/Logistics Service/);
    expect(read("components/sections/UseCases.jsx")).toMatch(/Platforms \& SaaS/);
    expect(read("components/sections/IntegrationTogether.jsx")).toMatch(/Land the Integration Together/);
    expect(read("components/sections/IntegrationTogether.jsx")).toMatch(/className=\"api-h2\"/);
    expect(read("components/sections/IntegrationTogether.jsx")).toMatch(/Each plan is valid for 12 months/);
    expect(read("components/sections/IntegrationTogether.jsx")).not.toMatch(/Get Started/);
    expect(read("components/sections/IntegrationTogether.jsx")).not.toMatch(/Popular/);
    expect(read("components/sections/IntegrationTogether.jsx")).not.toMatch(/What's in/);
    expect(read("components/sections/IntegrationTogether.jsx")).toMatch(/api-plan-custom/);
    expect(read("components/sections/IntegrationTogether.jsx")).toMatch(/plan-contact-qr/);
    expect(read("components/sections/IntegrationTogether.jsx")).toMatch(/Please scan the QR code/);
    expect(read("components/sections/IntegrationTogether.jsx")).not.toMatch(/plan-qr-mark/);
    expect(read("components/sections/IntegrationTogether.jsx")).not.toMatch(/is-custom/);
    expect(read("components/sections/IntegrationTogether.jsx")).not.toMatch(/4,000 carriers supported/);
    expect(read("components/sections/IntegrationTogether.jsx")).not.toMatch(/Onboard in 4 Steps/);
    expect(read("components/sections/IntegrationTogether.jsx")).not.toMatch(/IllusOnboardChat/);
    expect(read("components/sections/IntegrationTogether.jsx")).not.toMatch(/api-onboard/);
    expect(read("components/sections/IntegrationTogether.jsx")).not.toMatch(/Part6_/);
    expect(read("components/sections/BottomCta.jsx")).toMatch(/Ready to Build Smarter Tracking/);
    expect(read("components/sections/BottomCta.jsx")).toMatch(/Start Free/);
    expect(read("components/sections/BottomCta.jsx")).toMatch(/btn-switch/);
    expect(read("components/LandingPage.jsx")).toMatch(/<BottomCta/);
  });

  it("Enterprise and AI sections use copy-doc wording", () => {
    const ent = read("components/sections/Enterprise.jsx");
    expect(ent).toMatch(/id=\"enterprise\"/);
    expect(ent).toMatch(/Why Enterprise Trust 17TRACK API\?/);
    expect(ent).toMatch(/Enterprise-Grade Shipment Tracking Solution/);
    expect(ent).toMatch(/api-ent-badges/);
    expect(ent).toMatch(/Visible/);
    expect(ent).toMatch(/Reliable/);
    expect(ent).toMatch(/api-ent-ico/);
    expect(ent).toMatch(/4,000\+ Carriers Worldwide/);
    expect(ent).toMatch(/Enterprise-Grade Performance Assurance/);
    expect(ent).toMatch(/Security \& Global Compliance/);
    expect(ent).toMatch(/Dedicated SLA \& Dedicated Support/);
    const fedex = read("components/sections/FedExOfficial.jsx");
    expect(fedex).toMatch(/id=\"fedex-official\"/);
    expect(fedex).toMatch(/api-fedex-lockup/);
    expect(fedex).toMatch(/FedExLogo/);
    expect(fedex).toMatch(/Logo17Track/);
    expect(fedex).toMatch(/FedEx Official API Data/);
    expect(fedex).toMatch(/Standard List Price/);
    expect(fedex).toMatch(/Credits \/ Tracking/);
    expect(fedex).toMatch(/Near Real-Time Tracking Updates/);
    expect(fedex).toMatch(/Officially Authorized \& Trusted Data/);
    expect(fedex).toMatch(/Proactive Exception Alerts/);
    expect(fedex).toMatch(/Upgraded Proof of Delivery \(POD\)/);
    expect(fedex).toMatch(/btn-switch on-dark/);
    expect(fedex).toMatch(/btn-demo/);
    const apiCss = read("styles/api-page.css");
    expect(apiCss).not.toMatch(/\.api-fedex-card:hover/);
    expect(apiCss).not.toMatch(/\.api-fedex-pricing::before/);
    const ai = read("components/sections/AiIntelligence.jsx");
    expect(ai).toMatch(/id=\"ai-intelligence\"/);
    expect(ai).toMatch(/AI Make Every Tracking Signal/);
    expect(ai).toMatch(/AI EDD/);
    expect(ai).toMatch(/AI Carrier Identification/);
    expect(ai).toMatch(/api-ai-flow/);
    expect(ai).toMatch(/api-ai-pin/);
    expect(ai).toMatch(/api-ai-persp/);
    expect(ai).toMatch(/api-ai-shell/);
    expect(ai).toMatch(/api-ai-live/);
    expect(ai).toMatch(/api-ai-pblur/);
    expect(read("styles/api-page.css")).toMatch(/api-ai-pblur/);
    expect(read("styles/api-page.css")).toMatch(/backdrop-filter: blur\(calc\(160px/);
    expect(ai).toMatch(/api-ai-panel/);
    expect(ai).toMatch(/api-ai-orb/);
    expect(read("fx/modules/topbar-on-dark.js")).toMatch(/ai-intelligence|api-ai/);
    expect(read("fx/useLandingEffects.js")).toMatch(/aiIntelligenceBg|ai-intelligence-bg/);
    expect(read("fx/useLandingEffects.js")).toMatch(/aiDuoUnfold|ai-duo-unfold/);
    expect(read("fx/modules/ai-duo-unfold.js")).toMatch(/export function mount/);
    expect(read("fx/modules/ai-duo-unfold.js")).toMatch(/--ai-duo/);
    expect(read("fx/useLandingEffects.js")).toMatch(/thinkingOrb/);
    expect(read("fx/modules/thinking-orb.js")).toMatch(/api-ai-orb/);
    expect(read("fx/modules/ai-intelligence-bg.js")).toMatch(/createIntroFlowGl/);
  });

  it("CoverageBand replaces BrandsSay after TrustBand with globe + 5 metrics", () => {
    const band = read("components/sections/CoverageBand.jsx");
    expect(band).toMatch(/id=\"coverage\"/);
    expect(band).toMatch(/coverage-globe-canvas/);
    expect(band).toMatch(/Top Global Carriers Coverage/);
    expect(band).toMatch(/3,500\+/);
    expect(band).toMatch(/230\+/);
    expect(band).toMatch(/33\+/);
    expect(band).toMatch(/22M\+/);
    expect(band).toMatch(/16 years/);
    expect(band).toMatch(/Countries and Regions/);
    expect(band).toMatch(/Daily Tracking Requests/);
    expect(band).toMatch(/Industry Expertise/);
    expect(existsSync(join(process.cwd(), "public/world.json"))).toBe(true);
    const fx = read("fx/useLandingEffects.js");
    expect(fx).toMatch(/coverageGlobe|coverage-globe/);
    expect(fx).toMatch(/getElementById\([\"']coverage[\"']\)/);
    expect(read("fx/modules/coverage-globe.js")).toMatch(/export function mount/);
    expect(read("styles/landing.css")).toMatch(/\.coverage-band \{/);
    expect(read("styles/landing.css")).toMatch(/grid-template-columns: repeat\(6/);
  });

  it("ExploreMore cross-sells Tracking (not API self-promo)", () => {
    const explore = read("components/sections/ExploreMore.jsx");
    expect(explore).toMatch(/17TRACK ORDER TRACKING|explore-card-tracking/);
    expect(explore).toMatch(/17RETURNS|explore-card-returns/);
    expect(explore).toMatch(/returns-ui-photo/);
    expect(explore).toMatch(/returns-kv\.jpg/);
    expect(explore).toMatch(/returns-kv-fit/);
    expect(explore).not.toMatch(/explore-card-api/);
  });

  it("Explore cards stay flat (no 3D board tilt)", () => {
    const fx = read("fx/modules/landing-inline.js");
    expect(fx).not.toMatch(/setTilt|setCardLayers|--rx|--ry|--tz|--layer-x/);
    const css = read("styles/landing.css");
    expect(css).not.toMatch(/\.explore-card \{[\s\S]*?rotateX\(var\(--rx\)\)/);
    expect(css).not.toMatch(/\.explore-grid \{[\s\S]*?perspective:\s*1600px/);
  });

  it("page copy recipes follow tracking-foundation", () => {
    const css = read("styles/api-page.css");
    expect(css).toMatch(/\.api-h1 \{[\s\S]*?font-size: var\(--fs-display\)/);
    expect(css).toMatch(/\.api-h1 \{[\s\S]*?font-weight: 700/);
    expect(css).toMatch(/\.api-h1 \{[\s\S]*?line-height: 1\.1/);
    expect(css).toMatch(/\.api-h2 \{[\s\S]*?font-size: var\(--fs-h2\)/);
    expect(css).toMatch(/\.api-h2 \{[\s\S]*?font-weight: 700/);
    expect(css).toMatch(/\.api-h2 \{[\s\S]*?letter-spacing: var\(--track-title/);
    expect(css).toMatch(/\.api-lead \{[\s\S]*?font-size: clamp\(14px, calc\(12\.92px \+ 0\.3vw\), 17px\)/);
    expect(css).toMatch(/\.api-kicker \{[\s\S]*?letter-spacing: 0\.04em/);
    expect(css).toMatch(/\.api-s3 \{[\s\S]*?padding: var\(--sec-y\) 0/);
    expect(css).toMatch(/\.api-s3-head \{[\s\S]*?max-width: 760px/);
    expect(css).toMatch(/\.api-s3-head \{[\s\S]*?margin: 0 auto var\(--sec-head-gap\)/);
    expect(css).not.toMatch(/\.api-page \.section\.alt\.api-explore \{[\s\S]*?padding-top: 80px/);
  });

  it("useLandingEffects is the primary FX path (dock + deferred)", () => {
    const fx = read("fx/useLandingEffects.js");
    expect(fx).toMatch(/useLandingEffects/);
    expect(fx).toMatch(/mountProductDock/);
    expect(fx).toMatch(/observeVisibility|IntersectionObserver/);
    expect(fx).not.toMatch(/createElement\([\"']script[\"']\)/);
    const boot = read("fx/bootstrapLandingFx.js");
    expect(boot).toMatch(/retired|no-op|useLandingEffects/i);
  });

  it("Hero background is a light-blue gradient (shader retired) + three.js dot globe", () => {
    const css = read("styles/api-page.css");
    expect(css).toMatch(/\.api-page \.api-s1\.hero[\s\S]*?linear-gradient\(180deg, #f3f8ff/);
    expect(css).not.toMatch(/\.api-s1-shader/);
    expect(css).toMatch(/\.api-s1-hero-globe \{/);
    const fx = read("fx/useLandingEffects.js");
    expect(fx).not.toMatch(/heroWash/);
    expect(fx).toMatch(/heroGlobe/);
    const globe = read("fx/modules/hero-globe.js");
    expect(globe).toMatch(/from "three"/);
    expect(globe).toMatch(/hero-globe/);
    expect(globe).toMatch(/rotation\.y/);
  });

  it("topbar-on-dark mounts without requiring #ai-lab", () => {
    const fx = read("fx/useLandingEffects.js");
    expect(fx).toMatch(/topbarOnDark|topbar-on-dark/);
    const mod = read("fx/modules/topbar-on-dark.js");
    expect(mod).toMatch(/export function mount\s*\(/);
    expect(mod).toMatch(/topbar-on-dark/);
    expect(mod).toMatch(/#ai-intelligence|#use-cases/);
    expect(mod).not.toMatch(/#applications|\.api-s5/);
    expect(mod).toMatch(/return function dispose|return \(\)\s*=>/);
  });

  it("Applications section retired; app list lives in Use Cases, waves unmounted", () => {
    const fx = read("fx/useLandingEffects.js");
    expect(fx).not.toMatch(/mountNamed\([\"']roiPointWaves[\"']\)/);
    const uc = read("components/sections/UseCases.jsx");
    expect(uc).toMatch(/api-s2-app-list/);
    expect(uc).not.toMatch(/Track and trace your shipments in bulk/);
    const css = read("styles/api-page.css");
    expect(css).toMatch(/\.api-s2-app-item/);
  });

  it("Data Operations well is white-to-gray, dot grid removed (liquid grain unmounted)", () => {
    const fx = read("fx/useLandingEffects.js");
    expect(fx).not.toMatch(/s4LiquidGrain/);
    const css = read("styles/api-page.css");
    expect(css).toMatch(
      /\.api-s4-well \{[^}]*linear-gradient\(180deg, #ffffff 0%, #f7f8fa 55%, #e9ecf1 100%\)/s,
    );
    expect(css).not.toMatch(/\.api-s4-well::before/);
  });

  it("Applications CTA retired with the section (btn-switch still mounted for s4/CTA)", () => {
    const fx = read("fx/useLandingEffects.js");
    expect(fx).toMatch(/btnSwitch|btn-switch/);
    expect(read("fx/modules/btn-switch.js")).toMatch(/export function mount/);
  });

  it("use-cases sticky scroll drives 3D hub progress", () => {
    const fx = read("fx/useLandingEffects.js");
    expect(fx).toMatch(/useCasesScroll|use-cases-scroll/);
    expect(fx).toMatch(/useCasesBg|use-cases-bg-shader/);
    expect(read("fx/modules/use-cases-scroll.js")).toMatch(/export function mount/);
    expect(read("fx/modules/use-cases-scroll.js")).toMatch(/__isoHubWebGL|setProgress/);
    expect(read("fx/modules/iso-hub-webgl.js")).toMatch(/createIsoHubWebGL|three/);
    expect(read("fx/modules/use-cases-bg-shader.js")).toMatch(/export function mount/);
    expect(read("fx/modules/use-cases-bg-shader.js")).toMatch(
      /Fibonacci|particle earth|aLand|uSpin|progPt|particle-earth/
    );
    expect(read("fx/lib/particle-earth.js")).toMatch(
      /Fibonacci|particle earth|aLand|uSpin|progPt/
    );
    expect(read("components/visuals/ApiDomVisuals.jsx")).toMatch(
      /mountCarriersEarth|particle-earth/
    );
    expect(read("components/visuals/ApiDomVisuals.jsx")).not.toMatch(
      /S4_GLOBE_DOTS|api-s4-hub-globe/
    );
    expect(read("components/visuals/ApiDomVisuals.jsx")).toMatch(/api-s4-carriers-earth/);
    expect(read("components/visuals/ApiDomVisuals.jsx")).not.toMatch(/api-s4-carriers-earth-slot/);
    expect(read("fx/lib/particle-earth.js")).toMatch(/half-well|scale: 1\.3|manualVis/);
    expect(read("fx/modules/iso-hub-webgl.js")).toMatch(
      /hard-edge gradient sweep|xLead|createLinearGradient/
    );
    expect(read("components/sections/UseCases.jsx")).toMatch(/use-cases-scroll|api-s2-sticky/);
  });

  it("LandingPage provides glass-source/output canvases for dock FX", () => {
    const land = read("components/LandingPage.jsx");
    expect(land).toMatch(/id=\"glass-source\"/);
    expect(land).toMatch(/id=\"glass-output\"/);
    expect(land).toMatch(/glass-shell/);
    expect(land).toMatch(/api-page/);
    const dock = read("components/layout/ProductDock.jsx");
    expect(dock).toMatch(/product-dock/);
    expect(dock).toMatch(/data-product=\"api\"/);
  });

  it("FX modules export mount() and return a dispose function", () => {
    for (const name of [
      "responsive-fx.js",
      "liquid-glass-dock.js",
      "undertones-shader.js",
      "landing-inline.js",
      "impact-metrics.js",
      "impact-bg-shader.js",
      "use-cases-bg-shader.js",
      "hero-globe.js",
      "s4-liquid-grain.js",
      "bottom-cta-shader.js",
      "coverage-globe.js",
      "thinking-orb.js",
      "ai-title-particles.js",
      "border-beam.js",
      "ai-lab.js",
      "ai-duo-unfold.js",
    ]) {
      const mod = read(`fx/modules/${name}`);
      expect(mod).toMatch(/export function mount\s*\(/);
      expect(mod).toMatch(/return function dispose|return \(\)\s*=>/);
      expect(mod).not.toMatch(/return function dispose\(\)\s*\{\s*\}/);
    }
  });
});
