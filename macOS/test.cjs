const assert=require('node:assert/strict')
const nodes={}
function element(tag){
 const el={style:{},dataset:{},children:[],classList:{add(){},remove(){},toggle(){}},
 querySelector(){return null},querySelectorAll(){return []},insertBefore(child){this.children.push(child)},
 setAttribute(k,v){this[k]=v},addEventListener(k,f){this['on'+k]=f},focus(){},before(){},remove(){},
 append(...c){this.children.push(...c)},replaceChildren(){this.children=[]},
 showModal(){this.open=true},close(){this.open=false},set id(x){nodes[x]=this},
 set innerHTML(x){this.content={textContent:x}}}
 return el
}
global.self=global.top=global.window=global
global.location={origin:'https://originn0.github.io',pathname:'/dynamic_social_democracy/'}
global.scrollTo=()=>{}
global.document={readyState:'complete',body:element(),head:element(),documentElement:element(),
 getElementById:x=>x==='content'?element():null,createElement:element,createElementNS:element}
let refresh
global.MutationObserver=class{constructor(f){refresh=f}observe(){} disconnect(){}}
      window.e={state:{sceneId:'main',qualities:{difficulty:1,time:5},currentHands:{main:[],'main.main_easy':[]}},
        game:{scenes:{'main.party':{isDeck:true},'main.govt':{isDeck:true,viewIf:'gov'},a:{isCard:true},b:{isCard:true}}},
        getCurrentScene:()=>({isHand:true,maxCards:3}),getCurrentChoices:()=>[{id:'main.party'},{id:'main.govt'}],
        _runPredicate:x=>!x||e.state.qualities.time>=6,
        _compileChoices:d=>[{id:'a',title:'Test',canChoose:!e.lock},{id:'b',canChoose:false}],
        playCard:id=>e.played=id}
      window.dendryUI={dendryEngine:e,contentToHTML:{convertLine:x=>x}}
require('./Dynamic Social Democracy.app/Contents/Resources/picker.js')
const buttons=()=>nodes['cp-pair'].children.map(slot=>slot.children[0])
assert.equal(buttons()[1]['aria-disabled']==='true',true)
e.state.qualities.time=6
const rows=()=>nodes['cp-actions'].children[2].children.slice(0,-1).map(li=>li.children[0])
for(const scene of ['main','main.main_easy']) for(const difficulty of [-1,0,1,2,3,4,5]) for(const i of [0,1]){
 e.state.sceneId=scene;e.state.qualities.difficulty=difficulty;e.played=null
 refresh()
 assert.equal(buttons()[i]['aria-disabled']==='true',false)
 buttons()[i].onclick({preventDefault(){},stopPropagation(){}})
 assert.equal(rows().length,1)
 rows()[0].onclick({preventDefault(){},stopPropagation(){}})
 assert.equal(e.played,'a')
}
buttons()[0].onclick({preventDefault(){},stopPropagation(){}})
e.lock=true;e.played=null
rows()[0].onclick({preventDefault(){},stopPropagation(){}})
assert.equal(e.played,null)
console.log('PASS deck gates, two hands, seven difficulty values, stale selection')
