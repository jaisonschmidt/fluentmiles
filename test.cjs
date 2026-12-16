const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
const b=await chromium.launch({channel:'chrome',headless:true,args:['--allow-file-access-from-files']})
try{
const p=await b.newPage({viewport:{width:390,height:844}})
p.setDefaultTimeout(3000)
p.on('pageerror',e=>console.log(e.message))
await p.addInitScript(()=>{window.__spoken=[];Object.defineProperty(window,'speechSynthesis',{value:{speak(u){window.__spoken.push(u.text);setTimeout(()=>u.onend(),50)},cancel(){}}});window.webkitSpeechRecognition=undefined})
await p.route('https://**/*',r=>{
const o=r.request().url().includes('openai'),v=JSON.stringify(r.request().postData().includes('Assess')?{feedback:'Correto'}:{title:'GPS',text:'Satélites',questions:[1,2,3].map(i=>({question:'Questão '+i,answer:'ref'}))})
r.fulfill({json:o?{choices:[{message:{content:v}}]}:{candidates:[{content:{parts:[{text:v}]}}]}})})
await p.goto(require('url').pathToFileURL(process.cwd()+'/dist/index.html').href)
const click=s=>p.getByText(s,{exact:true}).first().click()
await p.waitForSelector('#key')
await p.screenshot({path:'../work/mobile.png'})
await click('Testar sem chave')
const demoSpeech=await p.evaluate(()=>window.__spoken[0])
assert.match(demoSpeech,/A memória não funciona como uma câmera\./)
assert.match(demoSpeech,/próxima semana\.$/)
async function answer(){for(let i=0;i<3;i++){await p.getByText('Pergunta '+(i+1)+'/3').waitFor();await p.fill('input','teste');await p.keyboard.press('Enter')}}
await answer();await click('Configurar IA')
for(let provider of ['OpenAI','Gemini']){
await p.locator('button').filter({hasText:provider}).first().click();await p.fill('#key','mock');await click('Continuar');await p.fill('#name','Jaison');await click('Salvar e começar');await click('Iniciar novo estudo');await click('Como funciona o GPS');await click('Iniciar estudo');await answer();await click('Nova aula relacionada');await p.getByText('Questão 1').waitFor();await click('Sair');await p.reload();await p.waitForSelector('time');console.log(provider,await p.locator('time').count());await click('Configurações')
}
}finally{await b.close()}
})()

