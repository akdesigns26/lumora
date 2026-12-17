# Ready-to-paste AD examples (Firebase → Firestore → settings/app)

Every page (home, movies, tv, search, mylist, info, watch) has three slots:
`top`, `middle`, `bottom`. Each slot object looks like:

    "top": {
      "enabled":  true,
      "format":   "html",        ← "html" = ad-network snippet, "image" = banner image
      "code":     "",            ← for format "html": paste your ad network <script>/<ins> snippet
      "imageUrl": "",            ← for format "image": banner image URL
      "linkUrl":  "",            ← for format "image": where the banner clicks to
      "height":   90,            ← slot height in px (matches your network's banner size)
      "refreshSec": 0            ← optional auto-refresh every N seconds (0 = off)
    }

---------------------------------------------------------------
1) IMAGE BANNER EXAMPLE (simple, zero risk)
---------------------------------------------------------------
For e.g. a 300×250 creative hosted anywhere:

    "top": {
      "enabled": true,
      "format": "image",
      "imageUrl": "https://your-cdn.com/banner-970x90.jpg",
      "linkUrl": "https://your-offer.com",
      "height": 90,
      "refreshSec": 30
    }

---------------------------------------------------------------
2) HTML / SCRIPT SNIPPET EXAMPLE (Adsterra, AdSense, PropellerAds…)
---------------------------------------------------------------
Paste the code your ad network gives you into "code". Example shape
(USE YOUR OWN CODE FROM YOUR NETWORK DASHBOARD — do not copy this verbatim):

    "code": "<script type='text/javascript'>atOptions = { 'key' : 'YOUR_KEY', 'format' : 'iframe', 'height' : 90, 'width' : 728 };document.write('<scr'+'ipt src=…></scr'+'ipt>');</script>"

    "code": "<ins class='adsbygoogle' style='display:block' data-ad-client='ca-pub-XXXX' data-ad-slot='XXXX' data-ad-format='auto' data-full-width-responsive='true'></ins><script>(adsbygoogle = window.adsbygoogle || []).push({});</script>"

HTML snippets render inside a sandboxed iframe sized by "height", so
banner scripts that use document.write() cannot break the app.

---------------------------------------------------------------
3) TIPS FOR HIGHER CPM
---------------------------------------------------------------
- home.top      → 320×50 / 970×90 sticky-style banner above the hero
- home.middle   → in-feed banner between content rows (30s refresh works well)
- info.middle   → between cast and trailers (very visible, high viewability)
- watch.top     → above the player; watch.middle → right below the player
- Set "refreshSec": 30–60 only on slots whose networks allow refresh.
- Keep heights honest: the iframe is exactly "height" px tall.
