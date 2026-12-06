# LandTrail Android build

GitHub Actions builds `LandTrail.apk` from the web app in the repository root whenever the app changes
(see `.github/workflows/android.yml`). Download the latest build:
https://github.com/Pixel-Pioneer1/landtrail/releases/latest/download/LandTrail.apk

The signing key is stored encrypted in `keystore.jks.enc`; its password is the `KEYSTORE_PASSWORD` repository secret.
