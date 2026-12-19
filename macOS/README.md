# Dynamic Social Democracy for Mac

[Download DSD-Mac.zip from the latest release](https://github.com/JonasLautenschlaeger/dynamic_social_democracy/releases/latest/download/DSD-Mac.zip). Unzip, move Dynamic Social Democracy.app to Applications and double-click. Requires macOS 13 or later on Intel or Apple Silicon. The game and both card pickers are bundled. No developer tools or Terminal are needed.

The app is ad-hoc signed. Apple has not notarized it. If macOS blocks launch, review [Apple’s instructions](https://support.apple.com/en-us/102445). Saves from the earlier hosted version use a separate origin.

Choose a difficulty and start playing. Party Affairs and Government Affairs appear above the story on card turns. Government Affairs opens from June 1928 when eligible cards exist. Click a row to play or press Escape to cancel. Ordinary draws remain available.

## Building and testing

The Build Mac game workflow builds the game from this fork, compiles both CPU architectures, signs, archives, extracts and verifies the app. It opens the extracted bundle via LaunchServices and checks a visible window, game initialization and picker interactions in nine modes. The test uses simulated June conditions to exercise government cards. Release publication depends on the macOS checks passing.

The older DSD-macOS.zip and Launch-DSD.command are legacy files. Use the release linked above.
