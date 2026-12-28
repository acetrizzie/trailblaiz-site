#!/usr/bin/env python3
"""Analyze Trailblaiz research markdown corpus for themes, Maslow entry points, and UGC hooks."""

import json
import re
from collections import Counter, defaultdict
from pathlib import Path

RESEARCH_ROOT = Path(
    "/Users/test/Library/CloudStorage/GoogleDrive-atran416@gmail.com/My Drive/NMC Projects/TRAILBLAIZ/Trailblaiz-OS/RESEARCH"
)

FOLDERS = {
    "r_selfimprovement_stuck": "r_selfimprovement- stuck",
    "r_selfimprovement_journal": "r_selfimprovement- journal",
    "r_selfimprovement_potential": "r_selfimprovement- potential",
    "r_selfimprovement_dont_know": "r_selfimprovement- don't know what",
    "r_malementalhealth_lost": "r_malementalhealth- lost",
    "r_digitaljournaling_journal": "r_digitaljournaling- journal",
    "odg": "Ottawa Dads Group (ODG)",
    "rosebud_search": "Search- rosebud journal",
}

# Theme keywords — word-boundary aware where possible
THEME_KEYWORDS = {
    "stuck": r"\bstuck\b",
    "overwhelmed": r"\boverwhelm(?:ed|ing|s)?\b",
    "lost": r"\blost\b|\bfeeling lost\b|\bdon't know where\b",
    "cant_sleep": r"\bcan'?t sleep\b|\binsomnia\b|\b3\s*am\b|\bmiddle of the night\b|\bsleep(?:less|ing)\b",
    "anxious_anxiety": r"\banxious\b|\banxiety\b|\bpanic\b|\bspiraling\b|\bspiralling\b",
    "burnout": r"\bburn(?:out|ed|t)\b|\bexhausted\b|\bdepleted\b|\bdrained\b",
    "divorce_separation": r"\bdivorc(?:e|ed|ing)\b|\bseparat(?:e|ed|ion)\b|\bcustody\b|\bco-?parent\b|\bex-?wife\b|\bex-?husband\b",
    "parent_parenting": r"\bparent(?:ing|s)?\b|\bdad\b|\bdads\b|\bfather\b|\bmom\b|\bmother\b|\bkid(?:s)?\b|\bchild(?:ren)?\b|\btoddler\b|\bteen\b|\bbaby\b|\bnewborn\b",
    "founder_entrepreneur": r"\bfounder\b|\bentrepreneur\b|\bstartup\b|\bbusiness owner\b|\bfreelanc(?:e|ing|er)\b|\bside hustle\b|\bremote work\b",
    "journal_journaling": r"\bjournal(?:ing|s|ed)?\b|\bdiary\b|\bdaily log\b",
    "voice": r"\bvoice\b|\bvoice-?first\b|\bspeak(?:ing)?\b|\btranscri(?:be|ption)\b|\brecord(?:ing)?\b",
    "ai": r"\bAI\b|\bChatGPT\b|\bClaude\b|\bLLM\b|\bartificial intelligence\b|\bGPT\b|\brosebud\b|\breplika\b",
    "pattern": r"\bpattern(?:s)?\b|\brecurring\b|\brepeat(?:ing|s)?\b|\bcycle\b|\bloop\b|\bsame thing\b",
    "purpose_meaning": r"\bpurpose\b|\bmeaning(?:ful|less)?\b|\bwhy am i\b|\bwhat'?s the point\b|\bexistential\b",
    "potential": r"\bpotential\b|\bwasted potential\b|\bunfulfilled\b|\bcould be\b|\bwhat if\b",
    "dont_know_what": r"\bdon'?t know what\b|\bno idea what\b|\bnot sure what\b|\bwhat do i want\b|\bwhat should i\b|\bwhat next\b|\bwhere do i (?:go|start)\b",
    "mental_load": r"\bmental load\b|\bcognitive load\b|\btoo much in my head\b|\bcan'?t turn (?:off|my brain)\b|\bracing thoughts\b|\boverthink(?:ing|s)?\b",
    "depression": r"\bdepress(?:ed|ion|ing)\b|\bhopeless\b|\bnumb\b|\bempty\b|\bworthless\b|\bsuicid(?:e|al)\b",
    "isolation_lonely": r"\bisolat(?:ed|ion|ing)\b|\blonely\b|\bloneliness\b|\bno (?:one|friends)\b|\bdisconnected\b|\bwithdrawn\b",
    "career_stuck": r"\bcareer\b|\bjob\b|\bunemployed\b|\blaid off\b|\bfired\b|\bwork\b|\boffice\b|\bpromotion\b",
    "relationship": r"\brelationship\b|\bpartner\b|\bwife\b|\bhusband\b|\bboyfriend\b|\bgirlfriend\b|\bmarriage\b|\bdating\b|\bbreakup\b",
    "discipline_habits": r"\bdiscipline\b|\bhabit(?:s)?\b|\broutine\b|\bconsistency\b|\bprocrastinat(?:e|ion|ing)\b",
    "therapy": r"\btherapy\b|\btherapist\b|\bcounsel(?:ing|or)\b|\bmental health\b",
    "identity": r"\bwho am i\b|\bidentity\b|\bbecome(?:ing)?\b|\bauthentic\b|\btrue self\b|\bself-?worth\b|\bconfidence\b",
    "money_financial": r"\bmoney\b|\bfinancial\b|\bdebt\b|\bbills\b|\bincome\b|\bafford\b|\b$[\d,]+\b|\b1000/month\b",
    "age_late": r"\btoo late\b|\btoo old\b|\b(?:26|30|35|40|50)\b|\bmy age\b|\blate in life\b|\brunning out of time\b",
    "adhd_brain": r"\bADHD\b|\bneurodivergent\b|\bexecutive function\b|\bdopamine\b|\bfocus\b|\battention\b|\bbrain fog\b",
    "self_sabotage": r"\bself-?sabotag(?:e|ing)\b|\bself-?destruct\b|\bundo(?:ing)? myself\b",
    "decision_paralysis": r"\bdecision\b|\bparalysis\b|\bcan'?t decide\b|\bchoice\b|\bstuck between\b",
    "accountability": r"\baccountab(?:le|ility)\b|\bcheck-?in\b|\bhold me\b|\bneed someone\b",
}

# Pain phrase patterns (multi-word, high-signal)
PAIN_PHRASES = [
    (r"feel(?:ing)? stuck", "feeling stuck"),
    (r"don'?t know (?:what|how|where)", "don't know what/how/where"),
    (r"can'?t (?:sleep|focus|move|decide|stop)", "can't sleep/focus/move/decide/stop"),
    (r"going nowhere", "going nowhere"),
    (r"hit a wall", "hit a wall"),
    (r"burn(?:ed|t) out", "burned out"),
    (r"mental load", "mental load"),
    (r"no (?:one|friends) to talk", "no one to talk to"),
    (r"can'?t afford therapy", "can't afford therapy"),
    (r"lost (?:my|the) (?:job|way|myself)", "lost job/way/myself"),
    (r"too (?:much|many) (?:on my plate|going on)", "too much going on"),
    (r"same (?:cycle|loop|pattern)", "same cycle/loop/pattern"),
    (r"what'?s (?:the point|wrong with me)", "what's the point/wrong with me"),
    (r"running on empty", "running on empty"),
    (r"paralysis by analysis", "paralysis by analysis"),
    (r"comfort zone", "comfort zone"),
    (r"self sabotag", "self-sabotage"),
    (r"need (?:advice|help|vent)", "need advice/help/vent"),
    (r"rough patch", "rough patch"),
    (r"single dad", "single dad"),
    (r"co-?parent", "co-parenting"),
    (r"racing thoughts", "racing thoughts"),
    (r"can'?t turn (?:off|my brain)", "can't turn off brain"),
    (r"wasted potential", "wasted potential"),
    (r"don'?t know who i am", "don't know who I am"),
    (r"no direction", "no direction"),
    (r"starting over", "starting over"),
    (r"failed (?:again|many times)", "failed again/many times"),
    (r"nobody\b", "feeling like nobody"),
    (r"burden", "feeling like a burden"),
    (r"numb", "feeling numb"),
    (r"hopeless", "hopeless"),
]

# Maslow mapping
MASLOW_THEMES = {
    "survival_safety": [
        "cant_sleep", "money_financial", "divorce_separation", "depression",
        "burnout", "career_stuck", "therapy",
    ],
    "belonging_love": [
        "parent_parenting", "relationship", "isolation_lonely", "accountability",
    ],
    "esteem": [
        "career_stuck", "founder_entrepreneur", "identity", "age_late",
        "self_sabotage", "discipline_habits",
    ],
    "self_actualization": [
        "purpose_meaning", "potential", "dont_know_what", "pattern",
        "journal_journaling", "voice", "ai", "mental_load", "decision_paralysis",
    ],
}

# UGC hook templates derived from high-engagement patterns
HOOK_PATTERNS = [
    (r"\b(?:I'?m|I am) \d+.*(?:stuck|lost|overwhelmed)", "Age + stuck confession"),
    (r"\bon paper.*(?:great|good).*but", "On paper success, inner stuck"),
    (r"\b(?:finally|actually) (?:worked|stuck|helped)", "What finally worked"),
    (r"\b(?:nobody|no one) (?:talks about|told me)", "Nobody talks about X"),
    (r"\b(?:years?|months?) (?:of|trying)", "Years of trying X"),
    (r"\b(?:single dad|new dad|fellow dads)", "Dad identity hook"),
    (r"\b(?:lost my job|laid off|fired)", "Job loss pivot"),
    (r"\b(?:can'?t afford therapy|no therapy)", "Therapy gap / AI alternative"),
    (r"\b(?:voice|speak|talk).*(?:journal|reflect|process)", "Voice journaling angle"),
    (r"\b(?:pattern|cycle|loop).*(?:again|every)", "Pattern recognition hook"),
    (r"\b(?:mental load|too much in my head)", "Mental load hook"),
    (r"\b(?:don'?t know what|no direction|what next)", "Directionless hook"),
    (r"\b(?:burn(?:ed|t) out|running on empty)", "Burnout hook"),
    (r"\b(?:self-?sabotag|undo myself)", "Self-sabotage hook"),
    (r"\b(?:too late|running out of time)", "Age urgency hook"),
    (r"\b(?:AI|ChatGPT|Rosebud).*(?:journal|therapy|help)", "AI journaling hook"),
    (r"\b(?:parent|dad|kid).*(?:overwhelm|exhaust|hard)", "Parenting overwhelm"),
    (r"\b(?:entrepreneur|founder|business).*(?:stuck|overwhelm|fail)", "Founder stuck hook"),
    (r"\b(?:one (?:small|tiny) (?:change|habit))", "One small change hook"),
    (r"\b(?:why do I keep|same thing over)", "Why I keep repeating"),
]


def extract_title_and_body(text: str) -> tuple[str, str, dict]:
    """Parse frontmatter, title, and post body."""
    meta = {}
    body = text
    if text.startswith("---"):
        parts = text.split("---", 2)
        if len(parts) >= 3:
            fm = parts[1]
            body = parts[2]
            for line in fm.strip().splitlines():
                if ":" in line:
                    k, v = line.split(":", 1)
                    meta[k.strip()] = v.strip().strip('"')
    title = ""
    post_body = body
    m = re.search(r"^#\s+(.+)$", body, re.MULTILINE)
    if m:
        title = m.group(1).strip()
    post_match = re.search(r"## Post\s*\n(.*?)(?=\n## Comments|\Z)", body, re.DOTALL)
    if post_match:
        post_body = post_match.group(1).strip()
    else:
        # ODG / simpler format — use body after title
        post_body = re.sub(r"^#.*?\n", "", body, count=1, flags=re.DOTALL).strip()
    return title, post_body, meta


def analyze_text(text: str, counters: dict, phrase_counter: Counter, hook_counter: Counter):
    t = text.lower()
    for theme, pattern in THEME_KEYWORDS.items():
        if re.search(pattern, text, re.IGNORECASE):
            counters[theme] += 1
    for pattern, label in PAIN_PHRASES:
        if re.search(pattern, text, re.IGNORECASE):
            phrase_counter[label] += 1
    for pattern, label in HOOK_PATTERNS:
        if re.search(pattern, text, re.IGNORECASE):
            hook_counter[label] += 1


def score_from_meta(meta: dict) -> int:
    try:
        return int(re.sub(r"[^\d]", "", meta.get("score", "0") or "0"))
    except ValueError:
        return 0


def main():
    results = {
        "folder_stats": {},
        "global_theme_counts": Counter(),
        "folder_theme_counts": defaultdict(Counter),
        "global_pain_phrases": Counter(),
        "folder_pain_phrases": defaultdict(Counter),
        "global_hooks": Counter(),
        "folder_hooks": defaultdict(Counter),
        "maslow_by_folder": defaultdict(lambda: Counter()),
        "global_maslow": Counter(),
        "high_engagement_samples": [],
        "rosebud_key_threads": [],
        "odg_top_samples": [],
        "title_ngrams": Counter(),
    }

    total_files = 0

    for key, folder_name in FOLDERS.items():
        folder_path = RESEARCH_ROOT / folder_name
        if not folder_path.exists():
            print(f"MISSING: {folder_path}")
            continue

        md_files = sorted(
            f for f in folder_path.glob("*.md") if f.name != "_INDEX.md"
        )
        folder_themes = Counter()
        folder_phrases = Counter()
        folder_hooks = Counter()
        file_records = []

        for fp in md_files:
            try:
                text = fp.read_text(encoding="utf-8", errors="replace")
            except OSError:
                continue
            total_files += 1
            title, post_body, meta = extract_title_and_body(text)
            combined = f"{title}\n{post_body}"
            analyze_text(combined, folder_themes, folder_phrases, folder_hooks)
            analyze_text(combined, results["global_theme_counts"], results["global_pain_phrases"], results["global_hooks"])

            for theme, count in folder_themes.items():
                if re.search(THEME_KEYWORDS[theme], combined, re.IGNORECASE):
                    pass  # already counted per file once

            # Re-count per file for folder (fix: analyze_text increments globally in loop above)
            # Per-file theme count for maslow
            file_themes = Counter()
            file_phrases = Counter()
            file_hooks = Counter()
            analyze_text(combined, file_themes, file_phrases, file_hooks)

            for level, themes in MASLOW_THEMES.items():
                if any(file_themes.get(t, 0) > 0 for t in themes):
                    results["maslow_by_folder"][key][level] += 1
                    results["global_maslow"][level] += 1

            score = score_from_meta(meta)
            file_records.append({
                "file": fp.name,
                "title": title[:120],
                "score": score,
                "comments": meta.get("comments", ""),
                "themes": [t for t in file_themes if file_themes[t] > 0],
                "phrases": [p for p in file_phrases if file_phrases[p] > 0],
            })

            # Title bigrams for hook discovery
            words = re.findall(r"[a-z']{3,}", title.lower())
            for i in range(len(words) - 1):
                results["title_ngrams"][f"{words[i]} {words[i+1]}"] += 1

        results["folder_theme_counts"][key] = folder_themes
        results["folder_pain_phrases"][key] = folder_phrases
        results["folder_hooks"][key] = folder_hooks
        results["folder_stats"][key] = {
            "folder": folder_name,
            "file_count": len(md_files),
            "top_themes": folder_themes.most_common(10),
            "top_phrases": folder_phrases.most_common(8),
            "top_hooks": folder_hooks.most_common(8),
            "maslow": dict(results["maslow_by_folder"][key]),
        }

        # High engagement samples (reddit folders)
        if meta.get("platform") == "reddit" or "reddit" in folder_name.lower() or "selfimprovement" in folder_name or "malementalhealth" in folder_name or "digitaljournaling" in folder_name:
            top = sorted(file_records, key=lambda x: x["score"], reverse=True)[:5]
            results["high_engagement_samples"].extend(
                [{"folder": key, **r} for r in top if r["score"] > 0]
            )

        # Rosebud key threads — filter for journal/AI/therapy relevance
        if key == "rosebud_search":
            relevant = []
            for r in file_records:
                t = r["title"].lower()
                if any(k in t for k in ["rosebud", "journal", "ai", "therapy", "mental", "depress", "habit", "reflect", "vent", "private"]):
                    relevant.append(r)
            results["rosebud_key_threads"] = sorted(
                relevant, key=lambda x: x["score"], reverse=True
            )[:20]

        # ODG — sample posts with emotional/parenting/career themes
        if key == "odg":
            emotional = []
            for r in file_records:
                t = r["title"].lower()
                if any(k in t for k in ["advice", "help", "lost", "job", "single", "divorc", "rough", "lonely", "therapy", "debt", "stress", "overwhelm", "fail", "restart", "tragic", "leukem", "custody", "support"]):
                    emotional.append(r)
            results["odg_top_samples"] = emotional[:25]

    # Normalize folder theme counts (they were over-incremented in first loop — rebuild cleanly)
    results["folder_theme_counts"] = {}
    results["global_theme_counts"] = Counter()
    results["global_pain_phrases"] = Counter()
    results["global_hooks"] = Counter()
    results["maslow_by_folder"] = defaultdict(Counter)
    results["global_maslow"] = Counter()

    for key, folder_name in FOLDERS.items():
        folder_path = RESEARCH_ROOT / folder_name
        if not folder_path.exists():
            continue
        folder_themes = Counter()
        folder_phrases = Counter()
        folder_hooks = Counter()
        for fp in folder_path.glob("*.md"):
            if fp.name == "_INDEX.md":
                continue
            text = fp.read_text(encoding="utf-8", errors="replace")
            title, post_body, _ = extract_title_and_body(text)
            combined = f"{title}\n{post_body}"
            ft, fp2, fh = Counter(), Counter(), Counter()
            analyze_text(combined, ft, fp2, fh)
            for t, c in ft.items():
                folder_themes[t] += 1
                results["global_theme_counts"][t] += 1
            for p, c in fp2.items():
                folder_phrases[p] += 1
                results["global_pain_phrases"][p] += 1
            for h, c in fh.items():
                folder_hooks[h] += 1
                results["global_hooks"][h] += 1
            for level, themes in MASLOW_THEMES.items():
                if any(ft.get(t, 0) > 0 for t in themes):
                    results["maslow_by_folder"][key][level] += 1
                    results["global_maslow"][level] += 1
        results["folder_theme_counts"][key] = folder_themes
        results["folder_pain_phrases"][key] = folder_phrases
        results["folder_hooks"][key] = folder_hooks
        if key in results["folder_stats"]:
            results["folder_stats"][key]["top_themes"] = folder_themes.most_common(10)
            results["folder_phrases_top"] = folder_phrases.most_common(8)
            results["folder_stats"][key]["top_phrases"] = folder_phrases.most_common(8)
            results["folder_stats"][key]["top_hooks"] = folder_hooks.most_common(8)
            results["folder_stats"][key]["maslow"] = dict(results["maslow_by_folder"][key])

    # Audience comparison metrics
    segments = {}
    compare_groups = {
        "male_mental_health": ["r_malementalhealth_lost"],
        "self_improvement": [
            "r_selfimprovement_stuck", "r_selfimprovement_journal",
            "r_selfimprovement_potential", "r_selfimprovement_dont_know",
        ],
        "digital_journaling": ["r_digitaljournaling_journal"],
        "odg_dads": ["odg"],
        "rosebud_competitive": ["rosebud_search"],
    }
    for group_name, folder_keys in compare_groups.items():
        agg = Counter()
        n_files = 0
        maslow_agg = Counter()
        for fk in folder_keys:
            agg.update(results["folder_theme_counts"].get(fk, Counter()))
            n_files += results["folder_stats"].get(fk, {}).get("file_count", 0)
            maslow_agg.update(results["maslow_by_folder"].get(fk, Counter()))
        if n_files:
            rate = {t: round(c / n_files * 100, 1) for t, c in agg.most_common(15)}
            maslow_pct = {l: round(maslow_agg[l] / n_files * 100, 1) for l in maslow_agg}
            segments[group_name] = {
                "files": n_files,
                "top_themes_per_100_posts": rate,
                "maslow_distribution_pct": maslow_pct,
            }

    output = {
        "total_files_analyzed": total_files,
        "global_top_15_themes": results["global_theme_counts"].most_common(15),
        "global_top_15_pain_phrases": results["global_pain_phrases"].most_common(15),
        "global_top_15_ugc_hooks": results["global_hooks"].most_common(15),
        "global_maslow_entry_points": dict(results["global_maslow"]),
        "folder_stats": results["folder_stats"],
        "audience_segments": segments,
        "title_bigrams_top_20": results["title_ngrams"].most_common(20),
        "rosebud_key_threads": results["rosebud_key_threads"][:15],
        "odg_emotional_samples": [{"title": s["title"], "file": s["file"]} for s in results["odg_top_samples"][:15]],
        "high_engagement_reddit": sorted(results["high_engagement_samples"], key=lambda x: x["score"], reverse=True)[:20],
    }

    out_path = Path("/tmp/trailblaiz_research_analysis.json")
    out_path.write_text(json.dumps(output, indent=2, default=str))
    print(json.dumps(output, indent=2, default=str))
    print(f"\n--- Written to {out_path} ---")


if __name__ == "__main__":
    main()
