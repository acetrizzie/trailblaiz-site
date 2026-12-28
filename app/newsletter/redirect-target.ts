/**
 * Builds the homepage signup URL for the /newsletter/ vanity link.
 * Keeps every incoming query param (e.g. ?from=ig) and, when "from" is set
 * and no utm_source was given, mirrors it into utm_source so PostHog records
 * the channel automatically (utm_medium=vanity, utm_campaign=newsletter).
 */
export function buildNewsletterTarget(search: string): string {
  const params = new URLSearchParams(search);
  const from = (params.get("from") ?? "").trim();
  if (from && !params.has("utm_source")) {
    params.set("utm_source", from.slice(0, 100));
    if (!params.has("utm_medium")) params.set("utm_medium", "vanity");
    if (!params.has("utm_campaign")) params.set("utm_campaign", "newsletter");
  }
  const qs = params.toString();
  return "/" + (qs ? "?" + qs : "") + "#signup";
}

/** Inline, no-framework redirect so the query string survives before hydration. */
export const NEWSLETTER_REDIRECT_SCRIPT =
  "(function(){try{" +
  "var p=new URLSearchParams(window.location.search);" +
  'var f=(p.get("from")||"").trim();' +
  'if(f&&!p.has("utm_source")){p.set("utm_source",f.slice(0,100));' +
  'if(!p.has("utm_medium"))p.set("utm_medium","vanity");' +
  'if(!p.has("utm_campaign"))p.set("utm_campaign","newsletter");}' +
  'var q=p.toString();window.location.replace("/"+(q?"?"+q:"")+"#signup");' +
  '}catch(e){window.location.replace("/#signup");}})();';
