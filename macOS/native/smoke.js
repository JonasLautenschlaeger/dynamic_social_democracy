(() => {
  if (!window.dsdPicker || !window.dendryUI?.dendryEngine?.state?.sceneId) return 'waiting'
  if (window.testStatus) return window.testStatus
  window.testStatus = 'waiting'
  const tick = () => new Promise(resolve => setTimeout(resolve, 70))
  const e = dendryUI.dendryEngine
  dendryUI.animate = false
  dendryUI.disable_audio = true
  ;(async () => {
    for (const mode of ['1928_main','1928_easy','1928_mod_mode','1928_hard','1928_historical','joever_mode','unemployed_mode','hitler_mode','wacky_weimar']) {
      e.beginGame()
      e.goToScene('root.start')
      if (mode.startsWith('1928')) {
        const i = e.getCurrentChoices().findIndex(c => c.id === 'root.'+mode && c.canChoose)
        if (i < 0) throw Error('missing mode '+mode)
        Array.from(document.querySelectorAll('ul.choices a[data-choice="'+i+'"]')).pop().click()
      } else e.goToScene('root.'+mode)
      await tick()
      const deck = key => document.querySelector('#cp-pair .cp-deck[data-deck="'+key+'"]')
      if (deck('govt')?.getAttribute('aria-disabled')!=='true') throw Error('early government '+mode)
      Object.assign(e.state.qualities,{month:6,time:6,spd_in_government:1,agriculture_minister_party:'SPD'})
      e.setState(JSON.parse(JSON.stringify(e.getExportableState())))
      await tick()
      for (const key of ['party','govt']) {
        deck(key).click()
        const row = document.querySelector('#content #cp-actions ul.choices a[data-card]')
        if (!row) throw Error('empty '+key+' '+mode)
        if (document.querySelector('dialog[open]') || document.querySelector('ul.hand')?.offsetWidth) throw Error('table still visible')
        if (key === 'party') {
          document.querySelector('#cp-actions .cp-return').click()
          await tick()
          if (!deck('govt')?.offsetWidth || document.querySelector('#cp-actions')) throw Error('return failed')
        }
        else {
          const before = e.state.sceneId
          row.click()
          await tick()
          if (before === e.state.sceneId) throw Error('play failed '+mode)
        }
      }
    }
    window.testStatus = 'PASS nine modes'
  })().catch(err => window.testStatus = String(err)+' '+e.state.sceneId)
  return 'waiting'
})()
