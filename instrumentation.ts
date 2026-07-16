/**
 * instrumentation.ts — runs ONCE when the Next.js server starts,
 * before any request handler or DB connection is attempted.
 *
 * We force Node.js to use Google (8.8.8.8) and Cloudflare (1.1.1.1) DNS
 * instead of the system/ISP DNS. This fixes MongoDB Atlas +srv:// SRV-record
 * lookup failures caused by ISPs (e.g. PTCL in Pakistan) that block DNS SRV queries.
 */

export async function register() {
  // Only apply in Node.js runtime (not edge runtime)
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const dns = await import("dns");
    dns.setDefaultResultOrder("ipv4first");
    dns.setServers([
      "8.8.8.8",   // Google DNS primary
      "8.8.4.4",   // Google DNS secondary
      "1.1.1.1",   // Cloudflare DNS primary
      "1.0.0.1",   // Cloudflare DNS secondary
    ]);
    console.log("✅ DNS overridden → Google (8.8.8.8) + Cloudflare (1.1.1.1)");
  }
}
