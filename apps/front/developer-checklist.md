# Web Developer Checklist

This is a checklist of things that you should check/consider before launching a website and as a daily routine for developers.
In case of missing something or different tools, please contribute!

## Best Practices

### Required:

- [ ] Fix broken links

  [W3C link checker](https://validator.w3.org/checklink)

- [ ] Spelling and grammar

  [Capitalization](https://en.wikipedia.org/wiki/Capitalization)

  [Writing Style](https://en.wikipedia.org/wiki/Writing_style)

  [Word variations (e.g. UK vs US)](https://en.wikipedia.org/wiki/American_and_British_English_spelling_differences)

- [ ] Check website in all browsers

  [BrowserShots.org](http://browsershots.org/)

  [Browserling.com](https://browserling.com/)

  [BrowserStack](https://www.browserstack.com/)

  [LambdaTest](https://www.lambdatest.com/)

  [CrossBrowserTesting](https://crossbrowsertesting.com/)

- [ ] Decide on www-subdomain

  [no-www.org score of 'B'](http://no-www.org/)

  [...or www.yes-www.org](https://www.yes-www.org/)

  [Handle 'www' in web.config](http://madskristensen.net/post/url-rewrite-and-the-www-subdomain)

## Mobile

### Required:

- [ ] Mobile-Friendly Test

  [Mobile Friendly Checker](https://www.google.com/webmasters/tools/mobile-friendly/)

- [ ] Use 'viewport' meta-tag

  [Don't forget the viewport meta-tag](https://webdesign.tutsplus.com/articles/quick-tip-dont-forget-the-viewport-meta-tag--webdesign-5972)

  [Make your website mobile friendly](https://www.hanselman.com/blog/MakeYourWebsiteMobileAndIPhoneFriendlyAddHomeScreenIPhoneIconsAndAdjustTheViewPort.aspx)

- [ ] Use correct input types

  [Input Type: Email, Url, Phone](https://www.htmlgoodies.com/guides/html5-forms-how-to-use-the-new-email-url-and-telephone-input-types/)

  [Diving in to HTML5 forms](http://diveintohtml5.info/forms.html)

- [ ] Test using real devices

  [Use BrowserStack to test on multiple devices](https://www.browserstack.com/responsive)

## Analytics & Monitoring

### Required:

- [ ] Uptime monitoring

  [Uptime Robot](https://www.uptimerobot.com/)

  [StatusCake.com](https://www.statuscake.com/)

- [ ] Traffic Analysis

  [Google Analytics](https://www.google.com/analytics)

  [StatCounter](https://statcounter.com/)

  [Clicky](https://clicky.com/)

  [Matomo (formerly known as Piwik)](https://matomo.org/)

## Performance

### Required:

- [ ] Google Page Speed score of 90+

  [Google PageSpeed Insights](https://developers.google.com/speed/pagespeed/insights/)

- [ ] Optimize HTTP headers

  [redbot.org](https://redbot.org/)

- [ ] Optimize Images

  [Next Image](https://nextjs.org/docs/pages/api-reference/components/image)

  [Analize how images affect your page](https://pageweight.imgix.com/)

  [TinyPNG](https://tinypng.com/)

  [kraken.io](https://kraken.io/)

  [squoosh.app](https://squoosh.app/)

  [PNGGauntlet for Windows](http://pnggauntlet.com/)

  [ImageOptim for Mac](https://imageoptim.com/)

## Usability

### Required:

- [ ] HTML5/CSS3 compatibily check

  [Can I Use](https://caniuse.com/)

  [W3C Internationalization Checker](https://validator.w3.org/i18n-checker/)

- [ ] Custom 404 page

  [A more useful 404](https://www.alistapart.com/articles/amoreuseful404/)

- [ ] Favicon

  [Real Favicon Generator](https://realfavicongenerator.net/)

  [Favicon Cheat Sheet](https://github.com/audreyr/favicon-cheat-sheet)

- [ ] Use friendly URLs
      [Nextjs SEO](https://nextjs.org/docs/getting-started/project-structure#seo)

  [SEO Friendly URLs](https://moz.com/learn/seo/url)

  [URL rewriting in ISS](https://docs.microsoft.com/en-us/iis/extensions/url-rewrite-module/url-rewrite-module-configuration-reference)

  [URL rewriting in Apache](https://httpd.apache.org/docs/current/mod/mod_rewrite.html)

  [URL rewriting in NGINX](https://www.nginx.com/blog/creating-nginx-rewrite-rules/)

- [ ] Print-friendly CSS

  [Set up a print stylesheet](https://www.smashingmagazine.com/2011/11/how-to-set-up-a-print-style-sheet/)

### Optional:

- [ ] Add search feature on your website

  [Google Custom Search](https://www.google.com/cse/)

  [Consider 'Open Search'](https://github.com/dewitt/opensearch)

- [ ] Enviroment Integration

  [Safari on iOS](https://developer.apple.com/library/archive/documentation/AppleApplications/Reference/SafariWebContent/ConfiguringWebApplications/ConfiguringWebApplications.html)

  [Internet Explorer on Windows](<https://docs.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/dev-guides/hh781490(v=vs.85)>)

## Semantics

### Required:

- [ ] Add meaning with structured data

  [Schema.org reference](https://schema.org/)

  [Schema-Creator.org](https://seoscout.com/tools/schema-generator)

- [ ] Check the semantics

  [Nextjs Metada](https://nextjs.org/docs/app/api-reference/functions/generate-metadata)

  [Google Structured Data Testing Tool](https://search.google.com/structured-data/testing-tool/)

  [Facebook OpenGraph Debugger](https://developers.facebook.com/tools/debug/)

  [Twitter Card Validator](https://cards-dev.twitter.com/validator)

## SEO

### Required:

- [ ] Google Rich Snippets

  [Online Tester](https://search.google.com/test/rich-results)

  [Getting Started](https://schema.org/docs/gs.html)

- [ ] robots.txt

  [Create a robots.txt file](https://developers.google.com/search/docs/advanced/robots/create-robots-txt)

- [ ] XML Sitemaps

  [Create sitemap online](https://www.xml-sitemaps.com/)

## Code Quality

### Required:

- [ ] HTML validation

  [W3C validator](https://validator.w3.org/)

  [HTML5 Validator.nu](https://html5.validator.nu/)

- [ ] World ready

  [W3C i18n checker](https://validator.w3.org/i18n-checker/)

## Accessibility

### Required:

- [ ] Accessibility validation

  [Web Content Accessibility Guidelines (WCAG) Overview](https://www.w3.org/WAI/standards-guidelines/wcag/)

  [Common problems and solutions](https://developer.mozilla.org/en-US/docs/Learn/Tools_and_testing/Cross_browser_testing/Accessibility)

  [Web Accessibility Evaluation Tool](https://wave.webaim.org/)

  [Test using a screen reader](https://www.nvaccess.org/)

- [ ] Color contrast

  [Check color contrast online](https://webaim.org/resources/contrastchecker/)

- [ ] WAI-ARIA Landmarks

  [Using WAI-ARIA Landmarks](https://accessibility.oit.ncsu.edu/using-aria-landmarks-a-demonstration/)

  [Guide to WAI-ARIA](https://alistapart.com/article/the-accessibility-of-wai-aria/)

  [Practical Examples](http://www.punkchip.com/2010/11/aria-basic-findings/)

## Security

### Required:

- [ ] Follow Best Practices

  [Observatory by Mozilla](https://observatory.mozilla.org/)

- [ ] Cross-site scripting

  [XSS cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)

  [DOM based XSS cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/DOM_based_XSS_Prevention_Cheat_Sheet.html)

- [ ] Cross-site request forgery

  [Explanation and walkthrough](https://blog.codinghorror.com/cross-site-request-forgeries-and-you/)

  [CSRF cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html)

### Optional:

- [ ] Secure connection (SSL)

  [Free SSL/TLS Certificates](https://letsencrypt.org/)

  [Setup SSL on ISS](https://support.microsoft.com/en-gb/help/299875/how-to-implement-ssl-in-iis)

  [Setup SSL on Apache](https://www.digicert.com/kb/csr-ssl-installation/apache-openssl.htm#ssl_certificate_install)

  [Setup SSL on NGINX](https://nginx.org/en/docs/http/configuring_https_servers.html)

  [SSL Server Test](https://www.ssllabs.com/ssltest/)

- [ ] HTTP Strict Transport Security

  [MDN Overview](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Strict-Transport-Security)

  [OWASP Overview](https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Strict_Transport_Security_Cheat_Sheet.html)

- [ ] Enable Content Security Policy

  [Content Security Policy](https://www.html5rocks.com/en/tutorials/security/content-security-policy/)

  [Content Security Policy (MDN)](https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP)

  [CSP Evaluator Online](https://csp-evaluator.withgoogle.com/)

## Social Media & Structured Data

### Optional:

- [ ] Structured Data for Google Search

  [How structured data works in Google Search](https://developers.google.com/search/docs/guides/intro-structured-data)

- [ ] Open Graph Protocol

  [Open Graph Protocol Reference](https://ogp.me/)

- [ ] Twitter Cards

  [Documentation](https://developer.twitter.com/en/docs/tweets/optimize-with-cards/overview/abouts-cards)

- [ ] Facebook

  [Sharing on Facebook](https://developers.facebook.com/docs/sharing/webmasters#markup)

- [ ] Add humans.txt

  [Humans.txt generator](https://humanstxtgenerator.beewits.com/)
