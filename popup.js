const $=id=>document.getElementById(id);
const key='manualAppliedPhrase';
async function refresh(){
  try {
    const [tab]=await chrome.tabs.query({active:true,currentWindow:true});
    const s=await chrome.tabs.sendMessage(tab.id,{type:'ltf-status'});
    $('visible').textContent=s.visible;
    $('hidden').textContent=s.hidden;
    $('status').textContent=!s.onJobs?'Open LinkedIn Jobs.':!s.query?'No active filter. All jobs are visible.':!s.detected?`Active filter: “${s.query}”. No cards detected.`:`Active filter: “${s.query}” · ${s.detected} cards detected · ${s.failed} hide failures`;
    $('samples').replaceChildren(...s.samples.map(x=>{const p=document.createElement('p');p.textContent=(x.hidden?'Hidden: ':'Visible: ')+x.title;return p;}));
  } catch(e) { $('status').textContent='Cannot connect. Refresh the LinkedIn tab after loading the extension.'; }
}
function updateButton(){ $('save').disabled=!$('query').value.trim(); }
$('query').addEventListener('input',updateButton);
$('filter-form').addEventListener('submit',async e=>{
  e.preventDefault();
  const phrase=$('query').value.trim();
  if(!phrase)return;
  await chrome.storage.local.set({[key]:phrase});
  refresh();
});
$('clear').addEventListener('click',async()=>{
  $('query').value='';updateButton();
  await chrome.storage.local.set({[key]:''});refresh();
});
chrome.storage.local.get({[key]:''},s=>{$('query').value=s[key];updateButton();refresh();});
setInterval(refresh,1000);
