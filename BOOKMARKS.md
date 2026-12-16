# Bookmarks

## bookmark-2026-12-16-v133 (Business calculator 1.3.3)
State when saved:
- Business calculator hosted script: business/business.v133.js, registered in Webflow as `s2e_business_calc` 1.3.3 (applied to page 6b212f1d4b965c1580280482, footer).
- Includes: live address lookup, satellite map with draggable roof outline, panels-per-roof label, "Update my estimate" button.
- Webflow style change same day: `.pt-link` got `background-position: 0% 100%` (underline sits under the text).
- Nothing in this state has been published by the agent.

To revert the Business calculator to this bookmark:
1. In Webflow, set the page script `s2e_business_calc` back to version 1.3.3 (all earlier versions stay registered, so any version can be re-applied).
2. In git: `git checkout origin/bookmark-2026-12-16-v133 -- business/` (the bookmark is a branch, frozen at the v133 commit).
3. Publish to staging.
