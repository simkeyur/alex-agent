# Saarthi

An installable phone app for talking to a self-hosted voice agent over a WebSocket. This repository holds only the page; the agent runs elsewhere, and you supply its address and passcode.

## Setup link

    https://simkeyur.github.io/saarthi-agent/#url=wss://your-host/saarthi&passcode=YOUR-PASSCODE

The part after `#` is never sent to the web server. The app saves both values on the device and clears them from the address bar.

On iPhone, open the link in Safari, tap **Copy setup link**, then Share > Add to Home Screen. Open the app from the Home Screen and tap **Paste setup link**.
