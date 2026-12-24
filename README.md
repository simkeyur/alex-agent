# Alex

An installable phone app for talking to a self-hosted voice agent over a WebSocket. This repository holds only the page; the agent runs elsewhere, and you supply its address and passcode.

## Setup link

    https://simkeyur.github.io/alex-agent/#url=wss://your-host/alex&passcode=YOUR-PASSCODE

The part after `#` is never sent to the web server. The app saves both values on the device and clears them from the address bar.

On iPhone, open the link in Safari, then tap Share > Add to Home Screen. The installed app opens already set up. The saved icon holds the passcode, so keep that link private.
