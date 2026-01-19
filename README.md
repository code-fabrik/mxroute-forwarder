# MXRoute forwarder extension

This extension adds a popup panel that allows users to easily create aliases
for any of the domains they host on MXRoute.

## Usage

* Login to https://panel.mxroute.com
* Create an API key on https://panel.mxroute.com/api-keys.php
* Open the addon settings and enter the Server, Username and API Key

## Development

Building the addon creates the addon files for a specific browser in the
`.output` directory. The browser option can be `firefox` or `chrome`.

```bash
yarn build:<browser>
```

### Firefox

Open `about:debugging`, click `Load temporary addon...` and select the
manifest.json in the `.output/firefox-mv2` directory.

### Chrome

TBD

## Release

Build the zip files:

```bash
yarn zip
yarn zip:firefox
```

Publish:

```bash
wxt submit --dry-run \
  --chrome-zip .output/mxroute-forwarder-0.0.1-chrome.zip \
  --firefox-zip .output/mxroute-forwarder-0.0.1-firefox.zip \
  --firefox-sources-zip .output/mxroute-forwarder-0.0.1-sources.zip \
  --edge-zip .output/mxroute-forwarder-0.0.1-chrome.zip
```
