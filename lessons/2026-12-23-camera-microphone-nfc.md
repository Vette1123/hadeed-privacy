# The policy names camera, microphone and NFC before the version that uses them ships

## What

The app's `main` gained progress photos with a camera, set videos, gym cards and NFC tags on 23 Dec.
`pnpm check:legal` in portfolio-v1 went red the same day. The policy now covers each one in Arabic and
English, the Android table lists `CAMERA` and `NFC`, and the README's rule names them.

## Mistakes

- The first draft said a backup file holds "your photos, videos and gym cards". `backup_zip.dart` never
  packs set videos, and the app's own text says "Backups do not include them". Read after writing it.

## What worked

- Reading the code behind each permission: Android drops the plugin's `RECORD_AUDIO`, so the microphone
  line is for iPhone only, and a tag holds a `hadeed://` link and nothing else.

## Rules

- A sentence about what a file holds is checked against the code that writes the file, before it is
  written down.
