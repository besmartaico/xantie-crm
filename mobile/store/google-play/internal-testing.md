# Xantie CRM on Android, private: Google Play internal testing

This puts the Xantie CRM app on the phones of people you invite, through
the Play Store, without a public listing.

- Up to **100 people**, each invited by the Google (Gmail) address their
  Android phone uses.
- Nobody can find the app by searching Google Play. It installs only from
  the link you send.
- No 12 tester rule, no 14 day wait, no store screenshots.
- Updates arrive on their phones by themselves.
- Each person still signs in to Xantie CRM with their normal account.

This is a **separate app** from Team HQ, Start Page and Home Control in
Play Console, with its own package name `com.xantie.crm` and its own
upload key. It lives under the same developer account, TheReiDev.

## Where things stand

| Piece | Status |
|---|---|
| The app | Built by the cloud build (**Mobile - Android**) on every change to `mobile/` |
| The signing key | Made 2026-12-29. Backup in `C:\Users\jeffe\xantie-crm-android-key`; the cloud build uses it from repo secrets |
| The file to upload (`app-release.aab`) | Made by every **Mobile - Android** run, signed with that key |
| Google Play developer account | TheReiDev, the same one as Team HQ |
| The app in Play Console | Created 2026-12-29 (app id 4972508032891536537), package `com.xantie.crm` |
| Testers | The `HQ Testers` list and a new `Xantie CRM Testers` list (jeff@xantie.com) |
| Releases | **1.0.0 (version code 1), live on internal testing since 2026-12-29** |
| Install link | https://play.google.com/apps/internaltest/4701278769900903371 |

Steps 1 to 3 below are done and kept for reference; only step 4 and "Later" still apply.

## Step 1. Create the app

In Play Console click **Create app** and fill in:

| Field | Value |
|---|---|
| App name | Xantie CRM |
| Default language | English (United States) |
| App or game | App |
| Free or paid | Free |

Tick the declarations and click **Create app**.

The package name `com.xantie.crm` is set the first time you upload the
bundle. **It is permanent once uploaded** and can never be changed or
reused.

You can skip the rest of the "Set up your app" list for now. Google lets
an internal test start before the app setup is finished.

## Step 2. Choose the testers

1. Left menu: **Test and release > Testing > Internal testing**.
2. Open the **Testers** tab. Reuse the existing **HQ Testers** list, or
   click **Create email list** to make a new one and add the Gmail
   addresses, comma separated.
3. Tick the list you want.
4. Under feedback, enter your support email.
5. Click **Save changes**.

Each address must be the Google account that person's phone is signed in to.

## Step 3. Upload the app

1. Get the file: GitHub > Actions > **Mobile - Android** > the latest run >
   Artifacts > `xantie-crm-android-release-bundle`. Unzip it to get
   `app-release.aab`. Never use an artifact named
   `...TEST-KEY-do-not-upload` (that means the signing secrets were missing).
2. On the **Internal testing** page click **Create new release**.
3. **Play App Signing:** accept the default, where Google creates and keeps
   the app signing key. Your upload key is how Google knows the file came
   from you.
4. Click **Upload** and pick `app-release.aab`.
5. Release name: `1.0.0`. Release notes:
   `First release of Xantie CRM for Android.`
6. Click **Next**, check there are no errors, then **Start rollout**.

## Step 4. Invite people

1. On the Internal testing page, **Testers** tab, click **Copy link**.
2. Send that link to the people on your list (or just yourself).

What each person does, on their Android phone:

1. Open the link while signed in to the Google account you listed.
2. Tap to accept the invitation.
3. Tap the link to Google Play and install **Xantie CRM**.
4. Open it and sign in with their CRM account.

Two things that are normal the first time:

- The link can take **a few hours** to start working after the very first
  rollout.
- The Play Store page shows a temporary name, `com.xantie.crm
  (unreviewed)`, until Google's "Set up your app" list is finished and
  reviewed. The app installs and works in the meantime; on the phone it is
  called Xantie CRM.

## Later

**Add or remove a person:** edit the email list on the Testers tab. They
then use the same link.

**Change the website:** nothing to do here. Push to `main` as usual and
the app shows it next time it is opened.

**Change the app itself** (icon, name, a native feature):

1. Raise `"version"` in `mobile/package.json` and push.
2. Download the new `app-release.aab` from that run.
3. Internal testing > **Create new release** > upload it > **Start rollout**.

## If Google refuses the upload

| Message | Meaning |
|---|---|
| Signed with the wrong key | The file was the TEST-KEY one, or the upload key was replaced. Download the artifact named `xantie-crm-android-release-bundle`. |
| Version code already used | Every run has a higher number. Download the newest run's file. |
| Package name already exists | Someone else registered `com.xantie.crm`, or it was created under another account. Ask Claude before changing anything. |
