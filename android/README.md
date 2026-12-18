# Trade Book Analysis Android app

This Android wrapper opens the Analyzer HTTPS website in a secure WebView. It does not copy TradeBook journal data into a second database and does not modify the TradeBook journal app.

## Build and install

The GitHub Actions workflow builds a debug-signed APK, verifies its APK signature, uploads the APK as a workflow artifact, and attaches it to a prerelease.

Download app-debug.apk from the latest Analyzer Android APK prerelease, open it on Android, and allow installation from that download source when Android asks.

This is an installable debug-signed APK for testing and private use. It is not a Play Store release or a production signing setup.

## PDF files

The WebView intercepts the Analyzer-generated PDF blob downloads and saves them to Downloads/TradeBook Analysis. Android 10 and later use the system Downloads collection. Older supported Android versions request storage permission only when a PDF is saved.

## Network and security

The app requires an internet connection. The API key is entered into the Analyzer web page and remains subject to that page's in-memory handling; the Android wrapper does not store it. The app blocks cleartext HTTP, cancels invalid SSL connections, and opens external website links in the user's browser.
