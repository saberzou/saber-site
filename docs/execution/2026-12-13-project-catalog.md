# Project catalog · December 13, 2026

Base d93e32d. Make Capop and Duckling Drive easy to find in the room, flat field and keyboard list. Preserve the Polaroid, lamp, cassette, Archer and seasonal toys. Use existing project art. Check desktop and phone layouts, links, loaded assets, drag, tap, keyboard access and the static fallback.

Pass 0 added the two devices and shared Projects dialog. The old list referenced 3,264,094 bytes of thumbnails including full-size PNGs. Both new lists reuse the small device icons. The 29 project links and images passed local checks. Both new public landing pages returned their expected titles. Older Apple links led to a regional Today page here, so keep the existing IDs and treat storefront access as unverified.

Refinement 1 of 3. Direct mouse clicks in the flat field sometimes targeted the drag surface. The holiday guest displaced the first project on phones. A fast keyboard change could pin a distant duplicate device under the controls. Keep clicks on links, preserve drag suppression, keep both new projects visible, anchor focus to the requested device and keep previews clear of the controls. Check the settled no-script list and refine link indicators and narrow-screen wrapping.

The revised phone layout showed both projects, intact controls, a centered keyboard preview and a readable 320px static list. Navigation worked via the drawer. The first local server also exposed a rejected model request that left the room loading in both browsers. A second server served all files. Chromium reported an aborted cross-document transition when leaving for a page without transition opt-in. Navigation completed. Check individual destinations separately.

Refinement 2 of 3. Retry a transient model failure once. If a required model still fails, route to the flat field instead of trapping visitors in the cassette loader. Verify both failures with a local request fixture, then confirm direct clicks, drag and touch navigation with normal assets.

Refinement 2 passed. One failed tablet request recovered in the room, two failures opened the flat field with 29 links. Explicit desktop clicks, phone taps, drag suppression and night mode passed. Both Chromium and the in-app browser reported an InvalidStateError when a project destination did not opt into the global view transition.

Refinement 3 of 3. Scope the existing paper fade to explicit view-switch links. Verify normal and reduced-motion navigation, back navigation and project destinations without transition errors.

Accepted locally after refinement 3. The final browser run reported no application errors or missing images. Both new destinations loaded from Projects. Back, both view switches, Tab, Escape, focus return and reduced motion passed. The in-app browser also confirmed the transition error was gone. The two small WebP device renders use the existing tablet and foldphone models. Capop uses its existing app icon and Duckling Drive uses the game's own SVG favicon. All 29 icon files total 312,051 bytes, a 90.4% reduction in referenced thumbnail bytes. This measures local file sizes, not whole-page transfer.

Compared with the original room, the Polaroid remains central with the same grid, lighting, typography and seasonal objects. The two new devices frame the camera on desktop. On phones both are visible around the holiday guest. Projects is the new visible control alongside Flat view. The fixed drawer heading, aligned icons and directional arrows remain clear at 390px. No horizontal overflow or overlap in the checked list and keyboard states.

Reproduce with `node scripts/sync-projects.mjs --check`, `node --check` on changed scripts, `git diff --check` and a local HTTP server. Inspect / and /field.html at 1280×720 and 390×844, open Projects, tab to Capop and Duckling Drive, then follow both links. Check the static list at 320×640 with JavaScript disabled. Abort the first tablet.glb request to verify retry, then both attempts to verify fallback.

Local evidence folder 2026-12-13-saber-site-01a26fee on External contains before-room.png, final-1280-room.png, final-390-room-list.png, final-390-keyboard.png, final-noscript.png, night.png and fallback.png. Phone sizes were emulated. Pending review and separate authorization for public push and deployment.

## Follow-up • Retro devices for Capop and Duckling Drive

New request after 2e76c23. Studio claim e17b616. Keep both project links, positions, seasonal models and artwork. Change only the two project devices in the room and flat field. Check the silhouettes, labels, controls, popovers and destinations at desktop and phone sizes.

Pass 0. Created a red twin-dial sketch toy and a yellow tabletop racing cabinet. Desktop and emulated phone navigation passed. The flat screen obscured the joystick ball. Refinement 1 of 3 raises the screen and uses a wide display to keep the duck beside the title and the stick clear of the image.

Refinement 1 passed. The stick now clears the lower bezel, the icon appears beside the title and both live screens fit. A fresh fetch revealed that main 4e1a006 renamed the game to Duck Duck Drive at the existing URL during this task. Refinement 2 of 3 matches the cabinet and catalog to the current game title. Leave game files and the URL intact. Recheck the longer label in the room, flat field and preview.

Accepted locally after 2/3 refinements. The new title fits in two lines beside the duck. Both icons loaded with zero measured overflow in flat view. Hover and touch previews, navigation to /duckling-drive/ from the room and /capop/ from the field passed in Chrome at 1280×720 and 390×844 with reduced motion on the emulated phone. No page errors or failing HTTP responses. The local game page at this branch base still says Duckling Drive. Current main 4e1a006 already has Duck Duck Drive. No game changes, public push, merge or deployment.

Rebuild with `node assets/3d/scripts/build_more.mjs sketchpad miniarcade`. Use assets/3d/scripts/render-flat.html over local HTTP to obtain the matching PNGs and projected screen bounds, then encode with cwebp -lossless. Only the obsolete flat renders were removed. Tablet and folding phone GLBs are still seasonal gifts. The 29 entries passed `node scripts/sync-projects.mjs --check`, and changed scripts passed node --check. Repeat on /?holiday=christmas and /field.html at the sizes above. In /Volumes/External/2026-12-13-saber-site-01a26fee/ compare retro-1280-flat.png with retro-r2-1280-flat.png. Final desktop and phone proofs are retro-r2-{1280,390}-{room,flat,capop,duckling-drive}.png.

## Approved production release

Saber approved merging the project catalog and retro devices into main and publishing to saberzou.ai. The release combines 9f27ab7 with 4e1a006, retaining the latest game title and stock data. Compared all rendered sources and artwork with the approved revision. Script syntax, catalog parity across 29 projects and whitespace checks passed. No UI refinements in this release. Verify the Pages run against the merge SHA, then check / and /field.html, the new device assets and both destinations on the custom domain.
