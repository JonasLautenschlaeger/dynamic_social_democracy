ObjC.import('Cocoa')
ObjC.import('WebKit')
function launch(args) {
  console.log("Initializing AppKit")
  const app = $.NSApplication.sharedApplication
  app.setActivationPolicy(0)
  const menu = $.NSMenu.alloc.init
  const root = $.NSMenuItem.alloc.init
  menu.addItem(root)
  const game = $.NSMenu.alloc.initWithTitle('Game')
  root.submenu = game
  game.addItemWithTitleActionKeyEquivalent('Reload Game', 'reload:', 'r')
  game.addItemWithTitleActionKeyEquivalent('Quit Dynamic Social Democracy', 'terminate:', 'q')
  app.mainMenu = menu
  console.log("Creating window")
  const frame = $.NSScreen.mainScreen.visibleFrame
  const rect = $.NSMakeRect(0,0,Math.min(1320,frame.size.width),Math.min(900,frame.size.height-40))
  const win = $.NSWindow.alloc.initWithContentRectStyleMaskBackingDefer(rect,15,2,false)
  win.releasedWhenClosed = false
  win.title = 'Dynamic Social Democracy'
  console.log("Initializing WebKit")
  const config = $.WKWebViewConfiguration.alloc.init
  const source = $.NSString.stringWithContentsOfFileEncodingError(args[0],4,null)
  config.userContentController.addUserScript($.WKUserScript.alloc.initWithSourceInjectionTimeForMainFrameOnly(source,1,true))
  const view = $.WKWebView.alloc.initWithFrameConfiguration(rect,config)
  view.autoresizingMask = 18
  win.contentView = view
  win.center
  win.makeKeyAndOrderFront(null)
  app.activateIgnoringOtherApps(true)
  view.loadRequest($.NSURLRequest.requestWithURL($.NSURL.URLWithString('https://originn0.github.io/dynamic_social_democracy/')))
  ObjC.registerSubclass({
    name: 'DSDWindowDelegate', protocols: ['NSWindowDelegate'],
    methods: {'windowWillClose:': {types:['void',['id']], implementation:function(note) {
      $.NSApplication.sharedApplication.stop(null)
    }}}
  })
  const delegate = $.DSDWindowDelegate.alloc.init
  win.delegate = delegate
  console.log("Entering event loop")
  app.run
  win.delegate = null
}
function run(args) {
  try { launch(args) } catch (error) {
    console.log(String(error) + ' at line ' + error.line)
    const alert = $.NSAlert.alloc.init
    alert.messageText = 'Dynamic Social Democracy could not start'
    alert.informativeText = String(error) + ' at line ' + error.line
    alert.runModal
  }
}
