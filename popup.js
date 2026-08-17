document.addEventListener('DOMContentLoaded', ()=>{
  updateQuotaUI();

  document.getElementById('abregeButton').addEventListener('click',()=>{
    chrome.tabs.query({ active: true, currentWindow: true}, (tabs)=> {
      chrome.scripting.executeScript({
        target: { tabId: tabs[0].id },
        func : getText
      }, (results)=> {

      // CHROME RUNTIME ERROR HANDLING.
      if (chrome.runtime.lastError) {
        document.getElementById('contentAbreged').textContent =
        'Accès non autorisé à cette page.';
        return;
      } // ..

        if (!results?.[0] || results[0].result === null){
          document.getElementById('contentAbreged').innerHTML = 'Aucun mail à resumer ici.'
        } else {
          const textTrouve = results[0].result;
          abregeText(textTrouve)
        }
      })
    })
  })
});


function getText(){
  // Selector isnt fix, it may change sometimes & will be update here.
  const actualSelector = ".a3s.aiL";
  let element = document.querySelector(actualSelector);
  return element ? element.innerText : null ;
};


async function abregeText(text){
  const p = document.getElementById('contentAbreged');

  const today = new Date().toISOString().split('T')[0];
  const quotaData = await chrome.storage.local.get(['lastUsageDate', 'requestCount']);

  let count = quotaData.requestCount || 0;
  let lastDate = quotaData.lastUsageDate || today;

  if (lastDate !== today) {
    count = 0;
    lastDate = today;
  }

  if (count >= 3) {
    triggerBlockUI();
    return;
  }

  p.innerHTML = 'Résumer en cours...';

  const lang = document.getElementById('langSelect').value;

  const param = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ text, lang }),
    };

  fetch('https://abregeai.onrender.com/api/abrege', param)
  .then(async (response) => {
    if (response.status === 429) {
      triggerBlockUI();
      throw new Error("QUOTA_EXCEEDED");
    }
    return response.json();
  })
  .then(async (data) => {
    p.innerHTML = `${lang=='fr' ? 'Voici votre mail Abrégé :' : 'Here is the summarized email : '} <br> ${data.candidates[0].content.parts[0].text}`;

    count++;
    await chrome.storage.local.set({ lastUsageDate: lastDate, requestCount: count });
    updateQuotaUI();
  })
  .catch(err => {
    if (err.message !== "QUOTA_EXCEEDED") {
      p.innerHTML = `Quelque chose s'est mal passé : ${err}`;
    }
  });
};

async function updateQuotaUI() {
  const today = new Date().toISOString().split('T')[0];
  const quotaData = await chrome.storage.local.get(['lastUsageDate', 'requestCount']);

  let count = quotaData.requestCount || 0;
  let lastDate = quotaData.lastUsageDate || today;

  if (lastDate !== today) {
    count = 0;
  }

  const remaining = Math.max(0, 3 - count);
  document.getElementById('quotaContainer').innerText = `⚡ Demandes gratuites restantes : ${remaining}/3`;

  if (remaining === 0) {
    triggerBlockUI();
  }
}

function triggerBlockUI() {
  document.getElementById('abregeButton').disabled = true;
  document.getElementById('quotaContainer').innerText = `⚡ Demandes gratuites restantes : 0/3`;
  document.getElementById('kofiBox').style.display = 'block';
}
