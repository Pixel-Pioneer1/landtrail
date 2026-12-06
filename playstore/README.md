# LandTrail on Google Play: submission kit

Everything to copy into Play Console. Upload file: `LandTrail.aab` from
https://github.com/Pixel-Pioneer1/landtrail/releases/latest (built automatically, signed with the LandTrail upload key).

## Store listing

**App name** (30 max): LandTrail: Find Your Land

**Short description** (80 max):
Record the way to your land, with landmarks, photos, boundaries and contacts.

**Full description**:

LandTrail helps you find land you bought, even where Google Maps has no road and no directions.

RECORD THE WAY IN
Start recording at the last place Google Maps can take you, a junction or a filling station, and walk or ride to the land. LandTrail draws your path on a satellite map. Add a landmark at every turn ("left at the blue church gate") and take a photo. Recording keeps going with the screen off until you tap Stop.

FIND IT AGAIN
Next time, Drive to start opens Google Maps to where your recording began. Then Follow route shows your path, your position and the next landmark, and warns you if you leave the path.

EVERYTHING ABOUT EACH PLOT
- Photos of the land
- The people who know it, with Call and WhatsApp buttons
- Size, price paid, date bought and the documents you hold (survey plan, receipt, deed of assignment, C of O)
- Notes on boundaries and neighbours

MEASURE THE LAND
Stand on each corner beacon, or tap the corners on the map, and LandTrail works out the size in square metres, plots of 50 × 100 ft and acres.

SHARE THE DIRECTIONS
Send someone the start point, your numbered landmarks and who to call, ready for WhatsApp.

FOR YOUR WHOLE TEAM
Sign in with Google and everyone you add sees the same plots on their own phone. Plots are saved to the cloud, so a lost phone loses nothing. It also works offline and syncs when you are back online.

No ads. Your data is not sold.

**Category**: Maps & Navigation
**Contact email**: ugoeneh287@gmail.com
**Privacy policy**: https://pixel-pioneer1.github.io/landtrail/privacy.html

**Graphics in this folder**
- `icon-512.png` (app icon, 512 × 512)
- `feature-graphic.png` (1024 × 500)
- Phone screenshots: take 4 to 8 on your phone after installing (Home with your plots, a plot page, Directions, Boundary, Recording, Follow route, Share). Portrait screenshots from a normal phone meet Play's size rules.

## App content answers

**Privacy policy**: https://pixel-pioneer1.github.io/landtrail/privacy.html

**App access**: All functionality is available without special access. Reviewers can tap "Use on this phone only" on the first screen to use every feature without signing in. Signing in with Google only adds team sync.

**Ads**: No, the app does not contain ads.

**Content rating questionnaire**: Category "Utility, Productivity, Communication, or Other". Answer No to violence, sexual content, language, controlled substances, gambling. Users can share info with each other? Yes: team members share plot information (closed team only, not public). Shares user location with other users? No, it shares saved plot locations and routes, not live location.

**Target audience**: 18 and over. Not designed for children.

**News app**: No. **Government app**: No. **Financial features**: None. **Health**: None.

**Data safety**
- Does the app collect or share user data? Yes, it collects (does not share).
- Is all data encrypted in transit? Yes.
- Can users request deletion? Yes, in the app (menu, Delete my account) and at https://pixel-pioneer1.github.io/landtrail/delete-account.html
- Data types collected (all for "App functionality"; "Account management" too for email/name; none for ads, analytics or marketing; collection is required only when signed in, optional otherwise):
  - Location: Precise location (routes, pins, boundary corners)
  - Personal info: Name, Email address (Google sign-in); Name and phone number of people the user adds to a plot ("Other info" is also fine)
  - Photos and videos: Photos
  - App activity: Other user-generated content (notes, plot details)
- Processed ephemerally? No. Data is stored.

**Account deletion URL**: https://pixel-pioneer1.github.io/landtrail/delete-account.html

**Foreground service permission declaration** (FOREGROUND_SERVICE_LOCATION)
- Task type: Location, user-initiated route recording (similar to fitness/route tracking).
- Description: "When the user taps Record a route, LandTrail records the path they take to their land so they can find it again later. The user expects recording to continue while the screen is off or while they use other apps, for example while riding a motorcycle taxi. A persistent notification is shown the whole time, and recording stops when the user taps Stop. The service never starts on its own."
- Video: record your phone screen for 30 to 60 seconds: tap Record a route, show the notification, lock the screen, walk a little, unlock and tap Stop. Upload it to YouTube as Unlisted and paste the link.

**Location permission**: The app asks for location "While using the app" only. It does not request background location (ACCESS_BACKGROUND_LOCATION), so no background location declaration is needed.

## Release steps (personal account)
1. Create the developer account (US$25, government ID), choose Personal.
2. Create app "LandTrail", default language English, App, Free.
3. Fill App content using the answers above, and the Store listing.
4. Testing > Closed testing > Create track. Upload `LandTrail.aab`. Add at least 12 testers' Gmail addresses. Send them the opt-in link.
5. Keep at least 12 testers opted in for 14 days in a row, then apply for production access in Play Console.
6. After approval, promote the release to Production.

Play App Signing: accept Google's default. Our key (in `android-build/keystore.jks.enc`) becomes the upload key.
After Play App Signing is on, copy the **App signing key SHA-1** from Play Console (Setup > App signing) and add it in Firebase (Project settings > Android app > Add fingerprint) so Google sign-in works for Play installs.
