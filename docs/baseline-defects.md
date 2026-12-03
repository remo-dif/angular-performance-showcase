# Deliberate baseline defects

These are hypotheses for future measurements.

| Deliberate defect | Future fix | What each defect should affect |
| --- | --- | --- |
| Render every product on each visit | Virtualize the list | Products DOM count, main-thread work, Lighthouse TBT, search and category presentation delay |
| Use default change detection for the catalog | Use OnPush with explicit state dependencies | Processing time, main-thread work, action-window blocking |
| Track rows by array position | Track by product ID | Search and category processing and presentation time when the visible rows change identity |
| Filter through template methods on each check | Compute and memoize results outside the template | Search and category processing time and long-task blocking |
| Refilter on every keystroke | Debounce search input | Three-key processing and blocking; debounce may add time to final readiness |
| Load oversized uncompressed bitmaps through plain image elements | Serve compressed, correctly sized images with responsive sources | Products byte weight, image LCP, and time to interactive |
| Build the SVG point string synchronously from the first 10,000 orders | Evaluate worker computation, data reduction, or a suitable renderer | Analytics main-thread work, LCP, and Lighthouse TBT |
| Eagerly load every route | Split by route and evaluate deferring below-the-fold content | Initial JS raw and gzip bytes, first-route main-thread work, FCP, and LCP |
| Use Zone.js with default scheduling | Evaluate zoneless change detection or event coalescing | Interaction processing, long-task count, and action-window blocking |
| Use plain HTTP requests for local JSON fixtures | Evaluate application caching with an invalidation policy | Repeat-navigation bytes and ready-frame latency after a warm visit; the current fresh-page protocol does not measure reuse |
| Render the full order table | Add pagination or virtual scrolling | Orders ready-frame latency, presentation delay, long-task count, and action-window blocking |
