<p align="center"><img src="icon.png" width="88" height="88" alt=""></p>
<h1 align="center">IchinoseLoki</h1>
<p align="center">A real-time voice changer for games and calls on Windows.</p>
<p align="center"><strong><a href="https://github.com/IchinoseLoki/kasane/raw/refs/heads/main/downloads/IchinoseLoki-v2-windows.zip">Download v2 for Windows x64 (6.3 MiB)</a></strong> &nbsp; · &nbsp; <a href="https://ichinoseloki.github.io/kasane/">Setup guide</a></p>

Speak into your usual microphone and send the converted voice to Discord, a game or your headphones. IchinoseLoki runs [w-okada’s VCClient](https://github.com/w-okada/voice-changer) locally and uses Microsoft Edge for its controls.

## Try it with headphones

1. Download the Windows ZIP above, right-click it and choose **Extract All**. Keep the files together.
2. Close any other VCClient sessions first. The included launcher stops all processes named `vcclient-server.exe` when it starts and exits.
3. Open the extracted folder and double-click **IchinoseLoki.vbs**. The app opens in an Edge window. If Windows scripting is unavailable, use **Start-IchinoseLoki.bat** and keep its terminal open.
4. Choose **Get samples** and download a voice after checking its terms. If you have a trusted RVC v2 model, choose **Upload model** and select its `.pth` file and optional `.index`. Select the model and let the shared files finish downloading.
5. Under **Input / output**, set **Input** to your microphone and **Output** to your headphones. Turn down the volume, leave **Passthrough** off, click **Start** and speak.

The ZIP includes the Windows server, interface and launchers. Voice models are separate. The initial model downloads need an internet connection.

## Let other people hear the changed voice

Install [VB-CABLE](https://vb-audio.com/Cable/) if you need a virtual microphone. Restart Windows after installation. Press **Stop** before switching devices, then use these settings.

| Where | Setting | Choose |
| --- | --- | --- |
| IchinoseLoki | Input | Your physical microphone |
| IchinoseLoki | Output | CABLE Input |
| IchinoseLoki | Monitor | Your headphones, or None |
| Game or call | Microphone | CABLE Output |
| Game or call | Speakers | Your headphones |

Click **Start** and check the microphone test in your chat app before joining. If people hear your regular voice, check that the chat app uses **CABLE Output** and that **Passthrough** is off. If you hear yourself twice, turn off **Monitor**.

## Launch and close

- **Create-Desktop-Icon.vbs** adds a shortcut. Move the extracted folder to its permanent home before running it.
- With the VBS launcher, close the app window to stop the server. The local interface runs at `http://127.0.0.1:18888/`.
- **Stop-IchinoseLoki.bat** is a fallback if the server stays open. It stops every VCClient server with the same executable name.

## About this build

This is a Windows distribution based on **w-okada/voice-changer 3.0.5**. The GitHub address stays at `IchinoseLoki/kasane` so existing links keep working. Use the download above for the complete app. The [windows folder](windows/) contains the launcher files and compiled web interface for inspection. The server binary is inside the ZIP. See the [upstream project](https://github.com/w-okada/voice-changer) for the engine source.

To verify a checkout, run `python tools/package.py --check` with Python 3.9 or newer. After editing existing interface or launcher files, run `python tools/package.py` to assemble a local ZIP in `dist/`. Python is only needed for those development tasks.

<details>
<summary>Verify the Windows download</summary>

In PowerShell, run this from the folder containing the downloaded ZIP.

```powershell
Get-FileHash .\IchinoseLoki-v2-windows.zip -Algorithm SHA256
```

Expected SHA-256

```text
e791d6c08abbdd88d125b8c44d722cb8dbabc3afe68cb5072c2aa4122c12dd8f
```
</details>

[MIT license](LICENSE.txt) · [Third-party notices](THIRD-PARTY-LICENSES.txt) · [Component licenses](windows/web/licenses.json)

Use voices you have permission to use. Each downloaded model has its own terms.
