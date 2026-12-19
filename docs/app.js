const pets = [
  {
    id:'00768659c1c90409f81dcdecbd270513', name:'Milo', species:'Dog', age:1, days:96,
    medical:'Needs a booster vaccination and follow-up skin check', goal:650,
    appeal:48, photo:'assets/pets/00768659c1c90409f81dcdecbd270513.jpg',
    story:'A young, social dog who has waited through three adoption events.',
    traits:['young','social','long-stay']
  },
  {
    id:'0254f54b148543442373d5aad45b2d1a', name:'Luna', species:'Dog', age:4, days:74,
    medical:'Requires dental scaling and monthly joint supplements', goal:1200,
    appeal:61, photo:'assets/pets/0254f54b148543442373d5aad45b2d1a.jpg',
    story:'A gentle adult dog whose calm temperament suits first-time adopters.',
    traits:['gentle','adult','medical-care']
  },
  {
    id:'ebaaa8e384b3d2f0a56c7ff7675c154c', name:'Shadow', species:'Cat', age:7, days:142,
    medical:'Needs bloodwork before a dental procedure', goal:900,
    appeal:37, photo:'assets/pets/ebaaa8e384b3d2f0a56c7ff7675c154c.jpg',
    story:'A quiet senior cat who is often overlooked despite being litter trained.',
    traits:['senior','overlooked','quiet']
  },
  {
    id:'1266dfa9bad7ab3c2cbee98fa1ac51f6', name:'Biscuit', species:'Dog', age:6, days:118,
    medical:'Needs physiotherapy after an old leg injury', goal:1500,
    appeal:43, photo:'assets/pets/1266dfa9bad7ab3c2cbee98fa1ac51f6.jpg',
    story:'A resilient dog recovering well and ready for a low-impact home routine.',
    traits:['resilient','recovery','long-stay']
  },
  {
    id:'3ed899a8334a8e5c74f4a554f3ce6f08', name:'Tiger', species:'Cat', age:0.6, days:39,
    medical:'Needs sterilization and a full vaccination course', goal:550,
    appeal:22, photo:'assets/pets/3ed899a8334a8e5c74f4a554f3ce6f08.jpg',
    story:'A curious kitten whose care cost is modest but time-sensitive.',
    traits:['kitten','curious','preventive-care']
  },
  {
    id:'53b536999aecd800cfda720f3ca363cb', name:'Amber', species:'Cat', age:3, days:88,
    medical:'Needs treatment for recurrent ear inflammation', goal:700,
    appeal:30, photo:'assets/pets/53b536999aecd800cfda720f3ca363cb.jpg',
    story:'An affectionate cat who responds well to handling and routine care.',
    traits:['affectionate','adult','treatment']
  }
];

const state = {selected:null, amount:50, donorTotal:0, matchTotal:0, gifts:[]};
const rm = n => 'RM ' + Math.round(n).toLocaleString('en-MY');
const clamp01 = n => Math.max(0, Math.min(1, n));

function urgencyScore(pet) {
  const wait = Math.min(pet.days / 180, 1);
  const ageRisk = pet.age >= 7 ? .9 : pet.age <= 1 ? .55 : .35;
  const medicalComplexity = Math.min(pet.goal / 1500, 1);
  return Math.round(100 * clamp01(.45 * wait + .3 * ageRisk + .25 * medicalComplexity));
}

function donorFit(pet) {
  const audience = Number(document.getElementById('audience').value);
  const attainable = clamp01((audience * .035 * 45) / pet.goal);
  const storyFit = pet.traits.includes('senior') || pet.traits.includes('recovery') ? .75 : .62;
  return Math.round(100 * clamp01(.58 * attainable + .42 * storyFit));
}

function priorityScore(pet) {
  const urgencyWeight = Number(document.getElementById('urgencyWeight').value) / 100;
  const appealWeight = 1 - urgencyWeight;
  return Math.round(appealWeight * pet.appeal + urgencyWeight * urgencyScore(pet));
}

function renderPets() {
  document.getElementById('audienceOut').textContent = Number(document.getElementById('audience').value).toLocaleString();
  document.getElementById('weightOut').textContent = document.getElementById('urgencyWeight').value + '%';
  const grid = document.getElementById('petGrid');
  const ranked = [...pets].sort((a,b) => priorityScore(b) - priorityScore(a));
  grid.innerHTML = ranked.map((pet,index) => `
    <article class="card pet-card ${state.selected===pet.id?'selected':''}" data-id="${pet.id}">
      <img src="${pet.photo}" alt="${pet.name}, illustrative ${pet.species.toLowerCase()} photo">
      <div class="pet-body">
        <div class="pet-title"><h3>#${index+1} ${pet.name}</h3><span class="species">${pet.species} · ${pet.age}y</span></div>
        <p>${pet.story}</p>
        <div class="score-row">
          <div class="score"><b>${pet.appeal}</b><span>ML appeal</span></div>
          <div class="score"><b>${urgencyScore(pet)}</b><span>Urgency</span></div>
          <div class="score"><b>${priorityScore(pet)}</b><span>Priority</span></div>
        </div>
        <p><b>Need:</b> ${pet.medical}<br><b>Target:</b> ${rm(pet.goal)} · ${pet.days} days in care</p>
        <div class="pet-actions"><button class="draft" data-action="draft">Draft campaign</button><button class="donate" data-action="donate">Simulate donation</button></div>
      </div>
    </article>`).join('');
}

function selectPet(id, jumpToDonate=false) {
  state.selected = id;
  const pet = pets.find(p => p.id === id);
  document.getElementById('draftTitle').textContent = `${pet.name}'s care campaign`;
  const urgency = urgencyScore(pet), fit = donorFit(pet), priority = priorityScore(pet);
  const monthlyNeed = Math.ceil(pet.goal / 25) * 25;
  document.getElementById('draftCopy').textContent =
`${pet.name} has spent ${pet.days} days in care and needs ${pet.medical.toLowerCase()}. The campaign target is ${rm(pet.goal)}.

Why now: ${pet.story} Our transparent scoring places ${pet.name} at priority ${priority}/100, combining photo appeal (${pet.appeal}/100), urgency (${urgency}/100), and donor-fit evidence (${fit}/100).

Suggested ask: a ${rm(50)} gift covers a meaningful share of the first treatment milestone; ${Math.ceil(monthlyNeed/50)} donors giving RM 50 can fully fund the campaign. Every ringgit is tracked in the public campaign ledger, and staff review all medical claims before publication.`;
  document.getElementById('headlineA').textContent = `A: Help ${pet.name} leave the shelter healthy`;
  document.getElementById('headlineB').textContent = `B: ${pet.days} days waiting — fund ${pet.name}'s care today`;
  document.getElementById('donorImage').src = pet.photo;
  document.getElementById('donorImage').alt = `${pet.name}, illustrative ${pet.species.toLowerCase()} photo`;
  document.getElementById('donorName').textContent = `${pet.name} · ${rm(pet.goal)} goal`;
  document.getElementById('donorNeed').textContent = pet.medical;
  renderPets();
  if (jumpToDonate) document.getElementById('donate').scrollIntoView({behavior:'smooth'});
}

function updateLedger() {
  const matchOn = document.getElementById('sponsorMatch').checked;
  const total = state.donorTotal + state.matchTotal;
  document.getElementById('ledgerDonations').textContent = rm(state.donorTotal);
  document.getElementById('ledgerMatch').textContent = rm(state.matchTotal);
  document.getElementById('ledgerTotal').textContent = rm(total);
  document.getElementById('heroRaised').textContent = rm(total);
  const goal = state.selected ? pets.find(p=>p.id===state.selected).goal : 1500;
  document.getElementById('progressBar').style.width = Math.min(100, total / goal * 100) + '%';
  document.querySelector('.donation-card .button').textContent = matchOn ? 'Simulate secure donation + sponsor match' : 'Simulate secure donation';
}

function simulateDonation() {
  if (!state.selected) selectPet(pets[0].id);
  const pet = pets.find(p=>p.id===state.selected);
  const fee = document.getElementById('coverFees').checked ? Math.max(1, state.amount * .025) : 0;
  const donorAmount = state.amount + fee;
  const match = document.getElementById('sponsorMatch').checked ? state.amount : 0;
  state.donorTotal += donorAmount;
  state.matchTotal += match;
  const tx = 'SIM-' + Date.now().toString(36).toUpperCase();
  const monthly = document.getElementById('monthly').checked ? 'monthly ' : '';
  state.gifts.unshift({tx, pet:pet.name, donorAmount, match, monthly});
  document.getElementById('receipt').textContent =
`Mock receipt ${tx}
${monthly}gift: ${rm(donorAmount)} to ${pet.name}
Sponsor match: ${rm(match)}
Status: authorized in simulation only

Webhook payload sent to ledger: payment.succeeded, sponsor.match.applied`;
  updateLedger();
}

function exportCsv() {
  const rows = [['rank','name','species','days_in_care','goal_rm','ml_appeal','urgency','donor_fit','priority','medical_need']];
  [...pets].sort((a,b)=>priorityScore(b)-priorityScore(a)).forEach((p,i)=>rows.push([i+1,p.name,p.species,p.days,p.goal,p.appeal,urgencyScore(p),donorFit(p),priorityScore(p),p.medical]));
  const csv = rows.map(r=>r.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\n');
  const url = URL.createObjectURL(new Blob([csv],{type:'text/csv'}));
  const a = Object.assign(document.createElement('a'),{href:url,download:'furgood_campaign_queue.csv'});a.click();URL.revokeObjectURL(url);
}

document.getElementById('petGrid').addEventListener('click', event => {
  const card = event.target.closest('.pet-card');
  if (!card) return;
  selectPet(card.dataset.id, event.target.dataset.action === 'donate');
});
document.querySelectorAll('.amounts button').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.amounts button').forEach(b=>b.classList.remove('selected'));
  button.classList.add('selected');state.amount = Number(button.dataset.amount);
}));
['audience','urgencyWeight','sponsorMatch'].forEach(id => document.getElementById(id).addEventListener('input',()=>{renderPets();updateLedger();}));
document.getElementById('donateButton').addEventListener('click',simulateDonation);
document.getElementById('exportCsv').addEventListener('click',exportCsv);
renderPets();selectPet(pets[0].id);updateLedger();
