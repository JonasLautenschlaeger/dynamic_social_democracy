import Cocoa
import WebKit

final class Game: NSObject, NSApplicationDelegate, WKNavigationDelegate {
    let window = NSWindow(contentRect: NSRect(x: 0, y: 0, width: 1180, height: 760),
                          styleMask: [.titled, .closable, .resizable, .miniaturizable],
                          backing: .buffered, defer: false)
    let view = WKWebView(frame: .zero)
    let url = URL(string: "https://originn0.github.io/dynamic_social_democracy/")!

    func applicationDidFinishLaunching(_ notification: Notification) {
        NSLog("AppKit finished launching")
        window.title = "Dynamic Social Democracy"
        window.isReleasedWhenClosed = false
        window.contentView = view
        window.center()
        window.makeKeyAndOrderFront(nil)
        NSLog("Window opened")
        NSApp.activate(ignoringOtherApps: true)
        let menu = NSMenu()
        let game = NSMenu(title: "Game")
        menu.addItem(NSMenuItem()).submenu = game
        game.addItem(withTitle: "Reload Game", action: #selector(start), keyEquivalent: "r").target = self
        game.addItem(withTitle: "Close Window", action: #selector(NSWindow.performClose(_:)), keyEquivalent: "w")
        game.addItem(withTitle: "Quit Game", action: #selector(NSApplication.terminate(_:)), keyEquivalent: "q")
        let edit = NSMenu(title: "Edit")
        menu.addItem(NSMenuItem()).submenu = edit
        for (name, action, key) in [("Cut","cut:","x"),("Copy","copy:","c"),("Paste","paste:","v"),("Select All","selectAll:","a")] {
            edit.addItem(withTitle: name, action: NSSelectorFromString(action), keyEquivalent: key)
        }
        NSApp.mainMenu = menu
        do {
            let code = try String(contentsOfFile: CommandLine.arguments[1], encoding: .utf8)
            view.configuration.userContentController.addUserScript(WKUserScript(source: code, injectionTime: .atDocumentEnd, forMainFrameOnly: true))
            view.navigationDelegate = self
            start()
        } catch {
            NSAlert(error: error).runModal()
            window.close()
        }
    }
    @objc func start() { view.load(URLRequest(url: url)) }
    func applicationShouldTerminateAfterLastWindowClosed(_ sender: NSApplication) -> Bool { true }
    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) { NSLog("Game page loaded") }
    func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) {
        if (error as NSError).code == NSURLErrorCancelled { return }
        let alert = NSAlert(error: error)
        alert.messageText = "Game could not load"
        alert.informativeText = error.localizedDescription
        alert.addButton(withTitle: "Retry")
        alert.addButton(withTitle: "Cancel")
        if alert.runModal() == .alertFirstButtonReturn { start() }
    }
}
let app = NSApplication.shared
let game = Game()
app.setActivationPolicy(.regular)
app.delegate = game
app.run()
