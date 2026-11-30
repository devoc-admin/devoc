// biome-ignore-all lint/performance/useTopLevelRegex: regexes must be inside page.evaluate (browser context)
import type { Page } from "playwright";
import type { NewsletterDetectionResult } from "../types";

/**
 * Detects newsletter signup forms on a page.
 * Searches for:
 * - Forms with email input + newsletter keywords
 * - Known newsletter provider patterns (Mailchimp, ConvertKit, Sendinblue/Brevo, Substack, HubSpot)
 */
export async function detectNewsletter({
  page,
}: {
  page: Page;
}): Promise<NewsletterDetectionResult> {
  // biome-ignore lint/complexity/noExcessiveCognitiveComplexity: browser code in page.evaluate is difficult to refactor
  return await page.evaluate(() => {
    // Provider detection patterns
    const providerPatterns: Array<{ name: string; patterns: RegExp[] }> = [
      {
        name: "Mailchimp",
        patterns: [
          /mailchimp/iu,
          /list-manage\.com/iu,
          /mc\.us\d+\.list-manage/iu,
          /chimpstatic/iu,
        ],
      },
      {
        name: "ConvertKit",
        patterns: [/convertkit/iu, /ck\.page/iu, /convertkit\.com/iu],
      },
      {
        name: "Brevo",
        patterns: [/sendinblue/iu, /brevo/iu, /sibforms/iu, /sib-form/iu],
      },
      {
        name: "Substack",
        patterns: [/substack/iu, /substackcdn/iu],
      },
      {
        name: "HubSpot",
        patterns: [/hubspot/iu, /hs-form/iu, /hsforms/iu],
      },
      {
        name: "Mailjet",
        patterns: [/mailjet/iu, /mjml/iu],
      },
      {
        name: "ActiveCampaign",
        patterns: [/activecampaign/iu, /_form\.act-on/iu],
      },
      // French providers
      {
        name: "Sarbacane",
        patterns: [/sarbacane/iu, /tipimail/iu, /sbc\d+\.com/iu],
      },
      {
        name: "Mailify",
        patterns: [/mailify/iu, /mailifyapis/iu],
      },
      {
        name: "Digitaleo",
        patterns: [/digitaleo/iu],
      },
      {
        name: "Spot-hit",
        patterns: [/spot-hit/iu, /spothit/iu],
      },
      {
        name: "Dolist",
        patterns: [/dolist/iu, /dolist\.net/iu],
      },
      {
        name: "Rapidmail",
        patterns: [/rapidmail/iu],
      },
      {
        name: "Message Business",
        patterns: [/message-business/iu, /messagebusiness/iu],
      },
      {
        name: "Getresponse",
        patterns: [/getresponse/iu, /gr-form/iu],
      },
    ];

    // Newsletter keywords (French & English)
    const newsletterKeywords =
      /newsletter|s'abonner|abonnement|inscription|subscribe|infolettre|bulletin|lettre\s+d'information|email\s+updates/iu;

    // 1. Check for known provider scripts/forms in page source
    const pageHtml = document.documentElement.outerHTML;

    for (const provider of providerPatterns) {
      for (const pattern of provider.patterns) {
        if (pattern.test(pageHtml)) {
          return {
            hasNewsletter: true,
            provider: provider.name,
          };
        }
      }
    }

    // 2. Search for forms with email input and newsletter keywords
    const forms = document.querySelectorAll("form");

    for (const form of forms) {
      const hasEmailInput =
        form.querySelector('input[type="email"]') !== null ||
        form.querySelector('input[name*="email"]') !== null ||
        form.querySelector('input[placeholder*="email" i]') !== null;

      if (!hasEmailInput) continue;

      // Check form for newsletter keywords
      const formText =
        form.textContent || form.getAttribute("aria-label") || "";
      const formAction = form.getAttribute("action") || "";
      const formClass = form.getAttribute("class") || "";
      const formId = form.getAttribute("id") || "";

      const combinedText = `${formText} ${formAction} ${formClass} ${formId}`;

      if (newsletterKeywords.test(combinedText)) {
        // Try to identify provider from form action
        for (const provider of providerPatterns) {
          for (const pattern of provider.patterns) {
            if (pattern.test(formAction)) {
              return {
                hasNewsletter: true,
                provider: provider.name,
              };
            }
          }
        }

        return {
          hasNewsletter: true,
        };
      }
    }

    // 3. Check for newsletter sections in page
    const newsletterSelectors = [
      '[class*="newsletter"]',
      '[id*="newsletter"]',
      '[class*="subscribe"]',
      '[id*="subscribe"]',
      '[data-component*="newsletter"]',
    ];

    for (const selector of newsletterSelectors) {
      const element = document.querySelector(selector);
      if (element) {
        const hasEmailInput =
          element.querySelector('input[type="email"]') !== null ||
          element.querySelector('input[name*="email"]') !== null;

        if (hasEmailInput) {
          return {
            hasNewsletter: true,
          };
        }
      }
    }

    return { hasNewsletter: false };
  });
}
