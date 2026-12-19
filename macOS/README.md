# Dynamic Social Democracy for macOS

Download DSD-macOS.zip using GitHub’s raw download button. Unzip it with Archive Utility and open Dynamic Social Democracy.app on macOS 13 or later. This unsigned, unnotarized build may be blocked by Gatekeeper. No Node or developer tools are needed to play.

This app uses the system WebKit with Swift when the developer tools are available, or JavaScript for Automation otherwise to load originn0’s live game. Internet access is required. Changes to the hosted game can affect compatibility. Saves use WebKit local storage. File imports, exports and popup windows have not been tested.

Start a game and choose any difficulty. On a card turn click Party Affairs or Government Affairs above the story. Government Affairs unlocks in June 1928 if eligible cards exist. Click a card to play immediately or press Escape to cancel. Random drawing remains available.

The picker is specific to the Mac app. It checks both normal and easy hand scenes and asks Dendry for eligible choices before displaying and again before playing. Run node test.cjs here for simulated engine tests. Repackage with zip -qr DSD-macOS.zip "Dynamic Social Democracy.app" Launch-DSD.command after edits. Keep the launcher executable.

## Launch diagnostics in 1.1.1

Extract the entire archive. The first Swift start may take a little time. Launch-DSD.command in the same folder opens the app through Terminal and displays live startup messages. Each run replaces ~/Library/Logs/DSD-launch.log. If the launcher itself never runs, no log will be created. The two WebKit hosts can have separate save stores.
