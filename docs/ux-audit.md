# UX audit

The audit started on `148ef591826d938b95045cdb309f0e66113b5b99`.
The production build contains the source measured at `71b3e4d`. The user is
a first-time visitor exploring a showcase with synthetic catalog and order data.

| Task | Entry point | Decision and safe next action |
| --- | --- | --- |
| Find a product | Products from the main menu or a direct link | Search by text, inspect the result count, and clear the search if needed. |
| Filter by category | Products category selector | Select a category, inspect matches, or return to all categories. |
| Browse orders | Orders from the menu or a direct link | Read a page of orders, use Previous or Next, or retry a failed page. |
| Read the dashboard | Root URL redirects to Dashboard | Read the synthetic counts and totals, or retry a failed summary. |
| Move between pages | Main navigation links and browser history | Activate a labelled link, confirm the destination, and use Back or Forward. |

## Production observations

Playwright ran against a production build on Chromium with the seeded data,
at 390 × 844 and 1440 × 844. The audit held local responses to expose loading
states and injected specific 503 or empty responses where noted.

| Priority | Workflow and steps at both widths | Observation | Acceptance criteria |
| --- | --- | --- | --- |
| High | From Dashboard, focus Analytics and press Enter while its first chunk request is held. | **REPRODUCED.** The previous heading and active link remain visible during the wait. There is no pending navigation cue. | A single polite navigation cue appears while the request is held. It clears by navigation completion without moving the underlying content. |
| High | Release the Analytics chunk and inspect focus and the title. Then use Back and Forward. | **REPRODUCED.** The document title changes correctly and history works. Focus remains on the Analytics link after its activation. | The destination heading receives focus after in-app link navigation. The route title stays correct. Browser history continues to restore its route without a duplicate live title. |
| High | In Products, load the catalog, select Books, and search for `no-matching-product`. | **REPRODUCED.** Zero results show a message and retain the query and category, but clearing both takes two actions. | A keyboard-operable Clear filters button resets query and category, restores the full count, and returns focus to search. |
| High | Fail the Dashboard summary with a 503, click Retry, and hold the new request. | **REPRODUCED.** Initial loading, failure, and recovery work. During retry, the old alert and enabled Retry button remain visible. | A pending status replaces the stale alert and Retry control while the request is in flight. Success renders the same seeded values and another failure restores Retry. |
| Medium | In Orders, hold page 2, fail it, and retry. Open Orders with a valid empty first page. | **REPRODUCED.** Pending pagination is disabled and Retry restores page 2. A valid empty page renders a header-only table below the zero count. | A successful empty page explains that there are no orders and omits the empty table. Loading, error recovery, and pagination still work. |
| Lower | Open Products with the preview and hold the full-catalog request after activating Load remaining products. | **REPRODUCED.** The button is disabled and the generic Loading status appears. The button disappears after success. The wording does not identify which catalog request is in progress. | For a later change, describe the full-catalog request in its existing status region and retain the disabled control and preview until it resolves. |
| None | Inspect the menu, then open the legacy Settings URL directly. | **REPRODUCED.** There is no Settings menu entry. The direct page displays a heading and no interactive settings. | Keep the placeholder out of navigation. Add controls only once a supported setting has a defined effect. |

## Keyboard, layout and accessibility

- The first nine Tab stops on Products were visible at their centers and did
  not sit behind sticky UI. Navigation links and row buttons showed outlines.
  Search and category use their own focus styles. This sampled path does not
  cover every focus target or every scroll position.
- The Analytics navigation target measured about 96 × 56 px on mobile and
  279 × 64 px on desktop. The search field measured 44 px high on mobile.
  The sampled inactive navigation text contrast was 6.22:1 against the sidebar.
- Reduced-motion emulation yielded a sidebar transition duration of 0 seconds
  at both widths. Other animations and browser-native zoom are unverified.
- This is partial automated browser evidence. There were no real user sessions,
  screen-reader checks, or full accessibility conformance audit. Screen-reader
  announcement quality remains a hypothesis until tested with assistive technology.

The implementation batch covers navigation status, route focus, clearing
product filters, Dashboard retry feedback, and the empty Orders state.
