// biome-ignore-all lint/performance/useTopLevelRegex: regexes must be inside page.evaluate (browser context)
// biome-ignore-all assist/source/useSortedKeys: platform should come before patterns for readability
import type { Page } from "playwright";
import type { SocialLinksResult } from "../types";

/**
 * Detects social media links on a page.
 * Searches for: Facebook, Twitter/X, LinkedIn, Instagram, YouTube, TikTok, GitHub, Mastodon
 */
export async function detectSocialLinks({
  page,
}: {
  page: Page;
}): Promise<SocialLinksResult> {
  // biome-ignore lint/complexity/noExcessiveCognitiveComplexity: nested loops for multi-pattern matching
  return await page.evaluate(() => {
    type SocialPlatformLocal =
      | "facebook"
      | "twitter"
      | "linkedin"
      | "instagram"
      | "youtube"
      | "tiktok"
      | "github"
      | "mastodon";

    const platformPatterns: Array<{
      platform: SocialPlatformLocal;
      patterns: RegExp[];
    }> = [
      {
        platform: "facebook",
        patterns: [/facebook\.com/iu, /fb\.com/iu, /fb\.me/iu],
      },
      {
        platform: "twitter",
        patterns: [/twitter\.com/iu, /x\.com/iu],
      },
      {
        platform: "linkedin",
        patterns: [/linkedin\.com/iu],
      },
      {
        platform: "instagram",
        patterns: [/instagram\.com/iu, /instagr\.am/iu],
      },
      {
        platform: "youtube",
        patterns: [/youtube\.com/iu, /youtu\.be/iu],
      },
      {
        platform: "tiktok",
        patterns: [/tiktok\.com/iu],
      },
      {
        platform: "github",
        patterns: [/github\.com/iu],
      },
      {
        platform: "mastodon",
        patterns: [
          // Generic Mastodon patterns
          /mastodon\./iu,
          /mstdn\./iu,
          // French instances
          /piaille\.fr/iu,
          /framapiaf\.org/iu,
          /mamot\.fr/iu,
          /pouet\.chapril\.org/iu,
          /mastouille\.fr/iu,
          /eldritch\.cafe/iu,
          /diaspodon\.fr/iu,
          /social\.music\.free\.fr/iu,
          /octodon\.social/iu,
          /toot\.aquilenet\.fr/iu,
          /social\.music\.free\.fr/iu,
          // European instances popular with French users
          /todon\.eu/iu,
          /chaos\.social/iu,
        ],
      },
    ];

    const result: Partial<Record<SocialPlatformLocal, string>> = {};

    // Search all links on the page
    const links = document.querySelectorAll("a[href]");

    for (const link of links) {
      const href = link.getAttribute("href");
      if (!href) continue;

      for (const { platform, patterns } of platformPatterns) {
        // Skip if we already found this platform
        if (result[platform]) continue;

        for (const pattern of patterns) {
          if (pattern.test(href)) {
            result[platform] = href;
            break;
          }
        }
      }
    }

    return result;
  });
}
