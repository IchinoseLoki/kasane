# Kasane

**[Run online →](https://ichinoseloki.github.io/kasane/)** &nbsp; · &nbsp; **[Download ZIP ↓](https://github.com/IchinoseLoki/kasane/archive/refs/heads/main.zip)**

Try 25 anime-inspired voice effects with your mic or a short audio clip. Listen to the difference, record a take or send your voice to a call. Your audio stays in your browser.

## Hear it first

1. [Open Kasane](https://ichinoseloki.github.io/kasane/) in desktop Chrome or Edge. Put on headphones.
2. Click **Play demo**. You’ll hear a short synthetic voice through the Shuri Himejima preset. The demo doesn’t need your microphone.
3. Click **Hear original** to compare. Click **Hear effect** to switch back. Try Yoruichi or Tsunade, then **Play clip** to hear the same sentence again.
4. Use the arrows to browse five portraits at a time, or search for a character or show. Click **Reset voice** to undo your adjustments.

These are fan-made effects applied to the way you speak. The names describe the inspiration. Kasane contains no actor clips or trained character models. It won’t change your language, accent or delivery.

## Use your mic

Click **Start mic** and allow access. Start with **Lower** if you have a deep speaking voice. If the result sounds too high, try **Middle** or **Higher**. Pitch moves the notes you speak. Resonance changes the vowel color. Try reducing it if the effect sounds thin.

Live output starts muted. Click **Record**, speak for a few seconds, then click **Finish**. Play the take back through your default device or save it as a WAV. Recordings stop after 60 seconds. Save yours before closing the tab.

To listen as you speak, select headphones under **Send audio to** and turn on **Send live audio to output**. Speakers can feed back into your microphone. Click **Stop mic** when you’re done.

## Use it in Discord, OBS or a game

The website can process your mic, but it can’t install a microphone device. On Windows, a virtual audio cable connects the two apps.

1. If you don’t have one, install [VB-CABLE](https://vb-audio.com/Cable/) from its official site. Restart if prompted.
2. Start the mic in Kasane. Choose your **physical microphone** and click **Refresh devices** if needed.
3. Click **Use VB-CABLE** or choose **CABLE Input** under **Send audio to**. Turn on **Send live audio to output**.
4. In the other app’s voice settings, select **CABLE Output** as its microphone. Keep the other app’s playback on your headphones.

Leave Kasane open and unmuted. Check the other app’s input meter before joining a call. If you only see the default output, try a current desktop version of Chrome or Edge. Some apps don’t let you select an input device. Don’t select the cable at both ends inside Kasane.

## Change a clip

Click **Open clip** and select up to 60 seconds of audio, up to 12 MiB. Choose a format your browser can decode, such as WAV or MP3. Try a preset and click **Save WAV**. The export uses your current settings for the entire clip. Click **Clear clip** to remove it from the studio.

## Open it like a Windows app

Extract the ZIP, then double-click **Start Kasane.cmd**. It opens the local studio in a Chrome or Edge app window when it finds one of those browsers in a standard location. Otherwise it opens your default browser. You can also open `index.html` directly.

The launcher does not install a driver or change your sound settings. The virtual cable is a separate setup step for games and calls. Keep the app window open while playing. Live sending turns off when the audio devices change. Check your routing before turning it back on.

## Run locally

Extract the ZIP and keep the files together. Open `index.html` in Chrome. If the browser restricts mic access for local files, use the HTTPS version above or run a local server from the extracted folder.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000). On Windows, use `py` in place of `python` if needed.

## How it works

[voice.js](./voice.js) estimates the period of voiced speech using normalized autocorrelation. It overlaps short, aligned sections of speech to change pitch, changes the playback speed within each section for resonance, then applies tone controls and a limiter. The audio processor uses a 48 ms buffer. Your devices, browser and call app add their own delay. Single voices in a quiet room work best. Breathy sounds, noisy recordings and fast pitch changes can cause artifacts.

[studio.js](./studio.js) handles device selection, presets and recording. The audio path runs locally in an AudioWorklet. Kasane never uploads your mic or clip. It requests portraits from [AniList](https://anilist.co/) over the network. Select **Character** to visit the source for each portrait. Initials appear if an image is unavailable. Portraits remain hosted by AniList and belong to their respective rights holders. This is an unofficial fan project. The demo is an original spoken test phrase synthesized with [Flite](https://github.com/festvox/flite).

To run the eleven audio and preset checks, open a terminal in the project folder with Node.js 20 or newer.

```sh
node --test voice.test.cjs
```
