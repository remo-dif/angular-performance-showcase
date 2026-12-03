# Deliberate baseline defects

- [ ] Render all products on every visit. Future fix: virtualize the list.
- [ ] Use default change detection for the catalog. Future fix: use OnPush with explicit state dependencies.
- [ ] Track rows by array position. Future fix: track by product ID.
- [ ] Filter multiple times per change detection cycle through template methods. Future fix: compute and memoize results outside the template.
- [ ] Refilter on every keystroke. Future fix: debounce search input.
- [ ] Load oversized uncompressed bitmaps through plain image elements. Future fix: serve sized and compressed images with responsive sources.
- [ ] Build the SVG point string synchronously from the first 10,000 orders. Future fix: measure worker computation, data reduction or a suitable renderer.
- [ ] Eagerly load every route. Future fix: split by route and evaluate deferring below-the-fold content.
- [ ] Use Zone.js with default scheduling. Future fix: evaluate zoneless change detection or event coalescing.
- [ ] Use plain HTTP requests for the local JSON files. Future fix: evaluate application caching with an invalidation policy.
- [ ] Render the full order table. Future fix: add pagination or virtual scrolling.
