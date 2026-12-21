# Make your own cold plunge log

By Dan Landau

This gives you your own copy of the app, at your own web address, with your sessions saved on your phone. Nothing you log goes to me or to anyone else.

There are three parts. Part 3 is optional.

| Part | What you need |
|---|---|
| 1. Get your own copy | A free [Netlify](https://www.netlify.com/) account |
| 2. Put it on your phone | Your phone |
| 3. Back it up to a Google Sheet (optional) | A Google account |

## Part 1: Get your own copy

Pick one of these two ways.

### If you have a GitHub account

1. Click this button: [![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/danlandau321/cold-plunge-log)
2. Sign in to Netlify when it asks.
3. Click **Connect to GitHub**.
4. Click **Save & Deploy**.
5. Wait for the site to finish publishing.
6. Copy the web address Netlify gives you. It ends in `.netlify.app`.

### If you don't

1. On this repo's main page, click the green **Code** button.
2. Click **Download ZIP**.
3. Unzip the file on your computer.
4. Go to [app.netlify.com/drop](https://app.netlify.com/drop).
5. Sign in or make a free account.
6. Drag the folder named `site` from the unzipped folder onto the page.
7. Copy the web address Netlify gives you. It ends in `.netlify.app`.

To get a nicer address, open the site in Netlify, go to **Domain management**, and change the site name.

## Part 2: Put it on your phone

### iPhone

1. Open your web address in Safari.
2. Tap the **Share** button.
3. Tap **Add to Home Screen**.
4. Tap **Add**.

### Android

1. Open your web address in Chrome.
2. Tap **Install on this phone** at the bottom of the Add screen.
3. Tap **Install**.

Open the app from your home screen from now on. It works with no signal.

The first time you log a plunge or a lake dip, the app asks for your location. It uses it only to look up the feels-like temperature and, if you ask, to mark the place. You can say no and type the temperature yourself.

## Part 3: Back it up to a Google Sheet (optional)

Without this, your log lives only on your phone. With it, every session is also copied to a Google Sheet that you own, and you can use the app on more than one device.

### Set up the Sheet

1. Go to [sheets.new](https://sheets.new) to make a new Google Sheet.
2. Name it something like "Cold plunge log".
3. In the menu, click **Extensions**, then **Apps Script**.
4. Delete everything in the editor.
5. Open [google-sheet/Code.gs](google-sheet/Code.gs) in this repo and copy all of it.
6. Paste it into the editor.
7. On line 6, replace `CHANGE-ME` with a key you make up. It works like a password, so make it at least 12 characters.
8. Click the **Save** icon.

### Turn the script on

1. Click **Deploy**, then **New deployment**.
2. Click the gear icon next to **Select type**.
3. Click **Web app**.
4. Set **Execute as** to **Me**.
5. Set **Who has access** to **Anyone**.
6. Click **Deploy**.
7. Click **Authorize access** and choose your Google account.
8. If Google says it hasn't verified the app, click **Advanced**, then **Go to** your project's name. This is your own script, running in your own account.
9. Click **Allow**.
10. Copy the **Web app URL**. It ends in `/exec`.

"Anyone" means anyone who has the URL can reach the script. It does nothing for them without your key.

### Connect the app

1. Open the app.
2. Tap **History**.
3. Scroll down to **Google Sheet**.
4. Paste the web app URL.
5. Type your key.
6. Tap **Connect**.

Your sessions appear in the Sheet on a tab named **Sessions**.

To add another phone or a computer, tap **Connect another device** and scan the code with that device's camera. The code contains your key, so don't share a picture of it.

### Good to know

- Add, change and delete sessions in the app, not in the Sheet. The app rewrites the Sessions tab when it syncs.
- Temperatures in the Sheet are always in °F, even if the app shows °C.
- The `when` column is there for you to read. You can build your own charts from the tab on a second tab.
- If you ever edit the script, click **Deploy**, then **Manage deployments**, then the pencil icon, and pick **New version**. The URL stays the same.

## Changing the app

The whole app is [site/index.html](site/index.html). If you change any file in `site`, also change the version name on the second line of [site/sw.js](site/sw.js) (for example `plunge-6` to `plunge-7`). That tells phones that already have the app to fetch the new one.
