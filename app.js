(()=>{
const products=[
{id:'c1',brand:'Lumiere',name:'Мягкий кремовый гель',price:690,segment:'budget',category:'cleanser',order:1,skin:['dry','sensitive','normal','unsure'],issues:['dryness','sensitivity'],actives:['пантенол','бетаин'],ingredients:'пантенол бетаин глицерин',allergens:[],vegan:true,crueltyFree:true,use:'Утром и вечером, вспень в ладонях и мягко смой водой.',functional:'очищает без выраженного обезжиривания'},
{id:'c2',brand:'Pure Form',name:'Балансирующий очищающий гель',price:890,segment:'middle',category:'cleanser',order:1,skin:['oily','combination','normal','unsure'],issues:['acne','pores'],actives:['цинк','аминокислоты'],ingredients:'цинк аминокислоты глицерин',allergens:['отдушка'],vegan:true,crueltyFree:true,use:'Используй утром и вечером без щёток и жёсткого трения.',functional:'смывает загрязнения и избыток себума, не пересушивая кожу'},
{id:'c3',brand:'Mild Atelier',name:'Ультрамягкая очищающая эмульсия',price:1850,segment:'high',category:'cleanser',order:1,skin:['dry','sensitive'],issues:['dryness','sensitivity'],actives:['сквалан','овёс'],ingredients:'сквалан овёс глицерин',allergens:[],vegan:true,crueltyFree:true,use:'Нанеси на влажную кожу, помассируй 30 секунд и смой.',functional:'подходит для реактивной кожи и помогает избежать стянутости'},
{id:'m1',brand:'Barrier Day',name:'Базовый крем с церамидами',price:790,segment:'budget',category:'moisturizer',order:4,skin:['dry','sensitive','combination','normal','unsure'],issues:['dryness','sensitivity'],actives:['церамиды','глицерин'],ingredients:'церамиды глицерин холестерин',allergens:[],vegan:false,crueltyFree:true,use:'После сыворотки или сразу после очищения утром и вечером.',functional:'поддерживает защитный барьер и уменьшает потерю влаги'},
{id:'m2',brand:'Still Skin',name:'Лёгкий барьерный флюид',price:1490,segment:'middle',category:'moisturizer',order:4,skin:['oily','combination','normal','sensitive','unsure'],issues:['acne','pores','sensitivity'],actives:['церамиды','ниацинамид 2%'],ingredients:'церамиды ниацинамид глицерин',allergens:[],vegan:true,crueltyFree:true,use:'Нанеси тонким слоем после активного средства.',functional:'увлажняет без тяжёлой плёнки и поддерживает защитный барьер'},
{id:'m3',brand:'Velour Calm',name:'Восстанавливающий крем-комфорт',price:3200,segment:'high',category:'moisturizer',order:4,skin:['dry','sensitive'],issues:['dryness','wrinkles','sensitivity'],actives:['пептиды','церамиды'],ingredients:'пептиды церамиды сквалан',allergens:['эфирные масла'],vegan:false,crueltyFree:true,use:'Используй вечером как завершающий шаг.',functional:'даёт насыщенную текстуру и поддерживает комфорт сухой кожи'},
{id:'s1',brand:'Calm Story',name:'Успокаивающая сыворотка 5%',price:650,segment:'budget',category:'serum',order:3,skin:['sensitive','dry','combination','unsure'],issues:['sensitivity','dryness'],actives:['пантенол 5%','центелла'],ingredients:'пантенол центелла глицерин',allergens:[],vegan:true,crueltyFree:true,use:'2–3 капли после очищения, затем крем.',functional:'снижает ощущение дискомфорта и добавляет увлажнение'},
{id:'s2',brand:'Skin Logic',name:'Сыворотка с ниацинамидом 5%',price:990,segment:'middle',category:'serum',order:3,skin:['oily','combination','normal','unsure'],issues:['pores','acne','tone'],actives:['ниацинамид 5%','цинк'],ingredients:'ниацинамид цинк глицерин',allergens:[],vegan:true,crueltyFree:true,use:'Начни 2–3 раза в неделю после очищения.',functional:'поддерживает барьер, помогает с жирностью и делает тон более ровным'},
{id:'s3',brand:'Day Bloom',name:'Антиоксидантная сыворотка 8%',price:2450,segment:'high',category:'serum',order:3,skin:['normal','dry','combination','unsure'],issues:['tone','wrinkles'],actives:['витамин C 8%','феруловая кислота'],ingredients:'витамин c феруловая кислота токоферол',allergens:[],vegan:true,crueltyFree:false,use:'Утром после очищения, затем крем и защита от солнца.',functional:'поддерживает ровный тон и антиоксидантную защиту'},
{id:'t1',brand:'Soft Active',name:'Азелаиновая эмульсия 10%',price:850,segment:'budget',category:'treatment',order:3,skin:['oily','combination','sensitive','normal','unsure'],issues:['acne','redness','tone','sensitivity'],actives:['азелаиновая кислота 10%'],ingredients:'азелаиновая кислота сквалан',allergens:[],vegan:true,crueltyFree:true,use:'Вечером 2–3 раза в неделю, не сочетай сразу с другими новыми активами.',functional:'подходит для работы с покраснением, высыпаниями и неровным тоном'},
{id:'t2',brand:'Clear Path',name:'Тоник с салициловой кислотой 1%',price:1290,segment:'middle',category:'treatment',order:2,skin:['oily','combination','normal','unsure'],issues:['acne','pores'],actives:['салициловая кислота 1%'],ingredients:'салициловая кислота бетаин',allergens:['спирт'],vegan:true,crueltyFree:true,use:'Только вечером 1–2 раза в неделю. При раздражении прекрати.',functional:'помогает очищать поры и поддерживать более ровную текстуру кожи'},
{id:'t3',brand:'Evening Lab',name:'Эмульсия с ретиналем 0.05%',price:2890,segment:'high',category:'treatment',order:3,skin:['normal','dry','combination','unsure'],issues:['wrinkles','tone'],actives:['ретиналь 0.05%'],ingredients:'ретиналь сквалан токоферол',allergens:[],vegan:true,crueltyFree:true,use:'Только вечером 1–2 раза в неделю. Не использовать при беременности.',functional:'подходит для аккуратной работы с текстурой кожи и возрастными изменениями'},
{id:'spf1',brand:'Sun Habit',name:'Ежедневная защита SPF 50',price:720,segment:'budget',category:'spf',order:5,skin:['dry','oily','combination','normal','sensitive','unsure'],issues:['tone','wrinkles','acne','dryness','sensitivity','pores'],actives:['UVA/UVB-фильтры'],ingredients:'uv фильтры глицерин',allergens:['отдушка'],vegan:true,crueltyFree:true,use:'Последним шагом утром. Обновляй при длительном пребывании на солнце.',functional:'обеспечивает ежедневную защиту от солнца'},
{id:'spf2',brand:'Soft Ray',name:'Флюид SPF 50 без отдушки',price:1590,segment:'middle',category:'spf',order:5,skin:['dry','oily','combination','normal','sensitive','unsure'],issues:['tone','wrinkles','sensitivity','acne','pores','dryness'],actives:['современные UVA/UVB-фильтры'],ingredients:'uv фильтры пантенол',allergens:[],vegan:true,crueltyFree:true,use:'Наноси щедро после крема каждое утро.',functional:'защищает и подходит тем, кто избегает отдушки'},
{id:'spf3',brand:'Golden Veil',name:'Комфортная защита SPF 50+',price:3300,segment:'high',category:'spf',order:5,skin:['dry','normal','sensitive','unsure'],issues:['tone','wrinkles','sensitivity','dryness'],actives:['UVA/UVB-фильтры','антиоксиданты'],ingredients:'uv фильтры антиоксиданты сквалан',allergens:[],vegan:false,crueltyFree:true,use:'Последний шаг утром; используй достаточное количество.',functional:'совмещает высокую защиту и насыщенную комфортную текстуру'},
{id:'m4',brand:'Simple Layer',name:'Универсальный увлажняющий лосьон',price:590,segment:'budget',category:'moisturizer',order:4,skin:['normal','oily','combination','unsure'],issues:['dryness','acne','pores'],actives:['глицерин','бетаин'],ingredients:'глицерин бетаин аллантоин',allergens:['отдушка'],vegan:true,crueltyFree:false,use:'Утром и вечером после сыворотки или вместо неё.',functional:'даёт базовое увлажнение без сложной схемы'},
{id:'s4',brand:'Quiet Formula',name:'Пептидная сыворотка',price:1790,segment:'middle',category:'serum',order:3,skin:['dry','normal','combination','unsure'],issues:['wrinkles','tone'],actives:['пептиды','гиалуроновая кислота'],ingredients:'пептиды гиалуроновая кислота',allergens:[],vegan:true,crueltyFree:true,use:'Утром или вечером перед кремом.',functional:'мягко поддерживает увлажнение и ощущение упругости'}
];

const segmentNames={budget:'бюджетный',middle:'средний',high:'высокий'};
const skinNames={dry:'сухая кожа',oily:'жирная кожа',combination:'комбинированная кожа',normal:'нормальная кожа',sensitive:'чувствительная кожа',unsure:'кожа, которую ещё хочется уточнить'};
const issueNames={acne:'акне',pores:'расширенные поры',dryness:'сухость',sensitivity:'чувствительность',wrinkles:'возрастные изменения',tone:'неровный тон'};
const categoryNames={cleanser:'Очищение',treatment:'Активный шаг',serum:'Сыворотка',moisturizer:'Увлажнение',spf:'Защита от солнца'};
const STORAGE_KEY='koyash_saved_profiles';

let step=0,lastAnswers=null,lastSelection=null;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const body=document.body;
const dialogOverlay=$('#dialogOverlay');
const dialogForm=$('#dialogForm');
const steps=$$('.dialog-step');
const back=$('#dialogBack');
const next=$('#dialogNext');
const progressBar=$('#progressBar');
const stepLabel=$('#dialogStepLabel');
const stepPercent=$('#dialogStepPercent');
const loading=$('#loading');
const result=$('#result');
const profileOverlay=$('#profileOverlay');
const profileContent=$('#profileContent');
const refineOverlay=$('#refineOverlay');
const menu=$('#mobileMenu');
const menuButton=$('#menuButton');

$('#year').textContent=new Date().getFullYear();

function lock(v){body.classList.toggle('is-locked',v)}
function showToast(text){$('#toastText').textContent=text;$('#toast').classList.add('is-visible');setTimeout(()=>$('#toast').classList.remove('is-visible'),2600)}

function updateSavedCounters(){
  const count=getSaved().length;
  ['#savedCountHeader','#savedCountMobile','#savedCountFooter'].forEach(sel=>{const el=$(sel);if(el)el.textContent=count});
}

function getSaved(){
  try{return JSON.parse(localStorage.getItem(STORAGE_KEY)||'[]')}catch{return []}
}
function setSaved(data){localStorage.setItem(STORAGE_KEY,JSON.stringify(data));updateSavedCounters()}

function openDialogue(){
  dialogOverlay.classList.add('is-open');
  dialogOverlay.setAttribute('aria-hidden','false');
  lock(true);
  resetDialogue(false);
}
function closeDialogue(){
  dialogOverlay.classList.remove('is-open');
  dialogOverlay.setAttribute('aria-hidden','true');
  if(!profileOverlay.classList.contains('is-open')&&!refineOverlay.classList.contains('is-open')) lock(false);
}

function openProfile(){
  profileOverlay.classList.add('is-open');
  profileOverlay.setAttribute('aria-hidden','false');
  renderProfile();
  lock(true);
}
function closeProfile(){
  profileOverlay.classList.remove('is-open');
  profileOverlay.setAttribute('aria-hidden','true');
  if(!dialogOverlay.classList.contains('is-open')&&!refineOverlay.classList.contains('is-open')) lock(false);
}

function openRefine(){
  refineOverlay.classList.add('is-open');
  refineOverlay.setAttribute('aria-hidden','false');
  lock(true);
}
function closeRefine(){
  refineOverlay.classList.remove('is-open');
  refineOverlay.setAttribute('aria-hidden','true');
  if(!dialogOverlay.classList.contains('is-open')&&!profileOverlay.classList.contains('is-open')) lock(false);
}

$$('[data-open-dialogue]').forEach(el=>el.addEventListener('click',openDialogue));
$('#dialogClose').addEventListener('click',closeDialogue);
dialogOverlay.addEventListener('click',e=>{if(e.target===dialogOverlay)closeDialogue()});
['#openProfile','#openProfileMobile','#openProfileFooter'].forEach(sel=>$(sel).addEventListener('click',openProfile));
$('#profileClose').addEventListener('click',closeProfile);
profileOverlay.addEventListener('click',e=>{if(e.target===profileOverlay)closeProfile()});
$('#refineSelection').addEventListener('click',openRefine);
$('#refineClose').addEventListener('click',closeRefine);
refineOverlay.addEventListener('click',e=>{if(e.target===refineOverlay)closeRefine()});
$$('[data-refine]').forEach(btn=>btn.addEventListener('click',()=>{
  closeRefine();
  if(btn.dataset.refine==='price'){
    const choice=dialogForm.querySelector('[name="budget"][value="budget"]');
    if(choice) choice.checked=true;
  }
  if(btn.dataset.refine==='less'){
    const choice=dialogForm.querySelector('[name="value"][value="minimalism"]');
    if(choice) choice.checked=true;
  }
  if(btn.dataset.refine==='soft'){
    const choice=dialogForm.querySelector('[name="issues"][value="sensitivity"]');
    if(choice) choice.checked=true;
  }
  result.classList.remove('is-active');
  dialogForm.style.display='';
  next.textContent='Собрать косметичку';
  showStep(Math.max(2,step-1));
  showToast('Давай подстроим подбор.')
}));

document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    closeDialogue();closeProfile();closeRefine();
  }
});

menuButton.addEventListener('click',()=>{
  const opened=!menu.classList.contains('is-open');
  menu.classList.toggle('is-open',opened);
  menuButton.setAttribute('aria-expanded',String(opened));
  lock(opened);
});
$$('[data-close-menu]').forEach(el=>el.addEventListener('click',()=>{
  menu.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded','false');
  lock(false);
}));

function updateProgress(){
  const pct=Math.round((step+1)/steps.length*100);
  progressBar.style.width=pct+'%';
  stepLabel.textContent=`Вопрос ${step+1} из ${steps.length}`;
  stepPercent.textContent=pct+'%';
  back.disabled=step===0;
  next.textContent=step===steps.length-1?'Собрать косметичку':'Дальше';
}

function showStep(index){
  step=Math.max(0,Math.min(index,steps.length-1));
  steps.forEach((item,n)=>item.classList.toggle('is-active',n===step));
  $$('.field-error').forEach(el=>el.textContent='');
  updateProgress();
  $('.dialog-window').scrollTo({top:0,behavior:'smooth'});
}

function validate(){
  const current=steps[step];
  if(step===0){
    const age=current.querySelector('[name="age"]');
    if(!age.value || +age.value<14 || +age.value>90){
      current.querySelector('[data-error="age"]').textContent='Укажи возраст от 14 до 90 лет.';
      return false;
    }
  }else if(step===2){
    if(!current.querySelector('[name="issues"]:checked')){
      current.querySelector('[data-error="issues"]').textContent='Выбери хотя бы одну задачу.';
      return false;
    }
  }else{
    const req=current.querySelector('[required]');
    if(req && !current.querySelector(`[name="${req.name}"]:checked`)){
      current.animate([{transform:'translateX(0)'},{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'translateX(0)'}],{duration:240});
      return false;
    }
  }
  return true;
}

next.addEventListener('click',()=>{
  if(!validate()) return;
  if(step<steps.length-1) showStep(step+1);
  else buildResult();
});
back.addEventListener('click',()=>showStep(step-1));

function getAnswers(){
  const formData=new FormData(dialogForm);
  return {
    age:+formData.get('age'),
    skinType:formData.get('skinType'),
    issues:formData.getAll('issues'),
    budget:formData.get('budget'),
    allergies:String(formData.get('allergies')||'').toLowerCase().split(/[,;\n]/).map(item=>item.trim()).filter(Boolean),
    value:formData.get('value'),
    experience:formData.get('experience'),
    vegan:formData.get('vegan')==='on',
    crueltyFree:formData.get('crueltyFree')==='on'
  };
}

function productAllowed(product,answers,ignoreBudget=false){
  if(!ignoreBudget && product.segment!==answers.budget) return false;
  if(answers.vegan && !product.vegan) return false;
  if(answers.crueltyFree && !product.crueltyFree) return false;
  const haystack=(product.ingredients+' '+product.allergens.join(' ')).toLowerCase();
  if(answers.allergies.some(item=>haystack.includes(item))) return false;
  return true;
}

function score(product,answers){
  let total=0;
  if(product.skin.includes(answers.skinType) || product.skin.includes('unsure')) total+=4;
  const matches=product.issues.filter(item=>answers.issues.includes(item));
  total+=matches.length*3;
  if(answers.value==='minimalism' && ['cleanser','moisturizer','spf'].includes(product.category)) total+=4;
  if(answers.value==='luxury' && product.segment==='high') total+=3;
  if(answers.value==='ethics' && product.vegan && product.crueltyFree) total+=4;
  if(answers.experience==='beginner' && product.category==='treatment') total-=2;
  if(answers.age<20 && product.actives.some(item=>item.toLowerCase().includes('ретин'))) total-=10;
  if(answers.skinType==='sensitive' && product.allergens.length) total-=3;
  return total;
}

function selectProducts(answers){
  let pool=products.filter(product=>productAllowed(product,answers));
  let fallback=false;
  if(pool.length<7){
    fallback=true;
    pool=products.filter(product=>productAllowed(product,answers,true));
  }
  pool=pool.map(product=>({...product,_score:score(product,answers)})).sort((a,b)=>b._score-a._score || a.price-b.price);

  const selected=[];
  ['cleanser','moisturizer','spf'].forEach(category=>{
    const item=pool.find(product=>product.category===category && !selected.some(saved=>saved.id===product.id));
    if(item) selected.push(item);
  });

  const targetCount=answers.value==='minimalism' ? 5 : 7;
  pool.forEach(product=>{
    if(selected.length>=targetCount) return;
    if(!selected.some(saved=>saved.id===product.id)) selected.push(product);
  });

  selected.sort((a,b)=>a.order-b.order || b._score-a._score);
  return {selected:selected.slice(0,10),fallback};
}

function buildReasoning(product,answers){
  const matchedIssues=product.issues.filter(item=>answers.issues.includes(item)).map(item=>issueNames[item]);
  const taskPart=matchedIssues.length ? `закрывает твои задачи: ${matchedIssues.join(', ')}` : 'закрывает один из базовых шагов ухода';
  const skinPart=product.skin.includes(answers.skinType) ? `подходит под выбранный тип кожи — ${skinNames[answers.skinType]}` : 'остаётся мягкой универсальной позицией';
  const activePart=product.actives.length ? `Ключевые компоненты: ${product.actives.join(', ')}.` : '';
  return `Это средство ${taskPart}, ${skinPart}. ${product.functional}. ${activePart}`;
}

function buildResult(){
  lastAnswers=getAnswers();
  lastSelection=selectProducts(lastAnswers);
  dialogForm.style.display='none';
  loading.classList.add('is-active');

  setTimeout(()=>{
    loading.classList.remove('is-active');
    result.classList.add('is-active');
    renderResult();
    $('.dialog-window').scrollTo({top:0,behavior:'smooth'});
  },1000);
}

function renderResult(){
  const answers=lastAnswers;
  const selection=lastSelection.selected;
  $('#resultTitle').textContent=answers.value==='minimalism' ? 'Короткая косметичка без перегруза' : 'Персональная косметичка по твоим ответам';
  $('#resultIntro').textContent=`Мы собрали ${selection.length} позиций, ориентируясь на тип кожи, задачи, комфортный бюджет, ограничения и то, насколько простой уход тебе нужен.`;
  $('#productCount').textContent=selection.length;
  $('#resultSegment').textContent=segmentNames[answers.budget];
  $('#totalPrice').textContent=selection.reduce((sum,product)=>sum+product.price,0).toLocaleString('ru-RU')+' ₽';

  const tags=[skinNames[answers.skinType],...answers.issues.map(item=>issueNames[item]),answers.vegan?'без компонентов животного происхождения':null,answers.crueltyFree?'марки без тестирования на животных':null].filter(Boolean);
  $('#resultTags').innerHTML=tags.map(tag=>`<span>${tag}</span>`).join('');

  const notice=$('#resultNotice');
  if(lastSelection.fallback){
    notice.classList.add('is-visible');
    notice.innerHTML='<b>Честно о результате:</b> в выбранном сегменте оказалось недостаточно позиций, поэтому мы добавили ближайшие подходящие варианты, чтобы косметичка была полной.';
  }else{
    notice.classList.remove('is-visible');
    notice.innerHTML='';
  }

  $('#cosmeticBag').innerHTML=selection.map((product,index)=>`
    <article class="product-card">
      <div class="product-card__top">
        <span class="product-card__index">${String(index+1).padStart(2,'0')}</span>
        <div>
          <span class="product-card__category">${categoryNames[product.category]}</span>
          <h3>${product.name}</h3>
          <span class="product-card__brand">${product.brand}</span>
        </div>
        <div class="product-card__price">
          <b>${product.price.toLocaleString('ru-RU')} ₽</b>
          <span>${segmentNames[product.segment]} сегмент</span>
        </div>
      </div>

      <div class="product-card__body">
        <div class="product-card__reason">
          <b>Почему именно это</b>
          <p>${buildReasoning(product,answers)}</p>
        </div>
        <div class="product-card__reason">
          <b>Как использовать</b>
          <p>${product.use}</p>
        </div>
      </div>

      <div class="product-card__footer">
        <div class="product-card__actives">${product.actives.map(item=>`<span>${item}</span>`).join('')}</div>
        <button class="product-link" type="button" data-product-link>Ссылка на товар</button>
      </div>
    </article>
  `).join('');

  $$('[data-product-link]').forEach(button=>button.addEventListener('click',()=>showToast('Ссылки на товары подключаются из каталога сервиса.')));
}

function buildSavedEntry(){
  if(!lastAnswers || !lastSelection) return null;
  const productsShort=lastSelection.selected.map(product=>({
    id:product.id,
    name:product.name,
    brand:product.brand,
    price:product.price,
    category:categoryNames[product.category],
    reason:buildReasoning(product,lastAnswers)
  }));
  return {
    id:'save_'+Date.now(),
    createdAt:new Date().toISOString(),
    title:lastAnswers.value==='minimalism' ? 'Короткая косметичка без перегруза' : 'Персональная косметичка',
    summary:{
      skin:skinNames[lastAnswers.skinType],
      issues:lastAnswers.issues.map(item=>issueNames[item]),
      segment:segmentNames[lastAnswers.budget],
      total:lastSelection.selected.reduce((sum,product)=>sum+product.price,0)
    },
    products:productsShort
  };
}

$('#saveProfile').addEventListener('click',()=>{
  const entry=buildSavedEntry();
  if(!entry) return;
  const saved=getSaved();
  saved.unshift(entry);
  setSaved(saved);
  showToast('Подборка сохранена в профиль.');
});

function removeSaved(id){
  const updated=getSaved().filter(item=>item.id!==id);
  setSaved(updated);
  renderProfile();
  showToast('Подборка удалена.');
}

function renderProfile(){
  const saved=getSaved();
  if(!saved.length){
    profileContent.innerHTML=`<div class="profile-empty"><b>Пока пусто.</b><br>Сохрани готовую косметичку после подбора — и она появится здесь. Всё хранится локально на этом устройстве.</div>`;
    return;
  }

  profileContent.innerHTML=saved.map(item=>{
    const date=new Date(item.createdAt).toLocaleDateString('ru-RU',{day:'2-digit',month:'long',year:'numeric'});
    return `
      <article class="saved-card">
        <div class="saved-card__top">
          <div>
            <small>сохранено ${date}</small>
            <h3>${item.title}</h3>
          </div>
          <strong>${item.summary.total.toLocaleString('ru-RU')} ₽</strong>
        </div>

        <div class="saved-card__summary">
          <span>${item.summary.skin}</span>
          <span>${item.summary.segment} сегмент</span>
          ${item.summary.issues.map(issue=>`<span>${issue}</span>`).join('')}
        </div>

        <div class="saved-card__products">
          ${item.products.map(product=>`
            <article>
              <div>
                <b>${product.category} · ${product.name}</b>
                <p>${product.reason}</p>
              </div>
              <div class="saved-card__price">${product.price.toLocaleString('ru-RU')} ₽</div>
            </article>
          `).join('')}
        </div>

        <div class="saved-card__footer">
          <button type="button" data-open-dialogue-from-profile>Собрать новую</button>
          <button type="button" data-remove-save="${item.id}">Удалить</button>
        </div>
      </article>
    `;
  }).join('');

  $$('[data-remove-save]').forEach(button=>button.addEventListener('click',()=>removeSaved(button.dataset.removeSave)));
  $$('[data-open-dialogue-from-profile]').forEach(button=>button.addEventListener('click',()=>{closeProfile();openDialogue()}));
}

function resetDialogue(clear=true){
  step=0;
  lastAnswers=null;
  lastSelection=null;
  dialogForm.style.display='';
  if(clear) dialogForm.reset();
  loading.classList.remove('is-active');
  result.classList.remove('is-active');
  showStep(0);
}
$('#restartDialogue').addEventListener('click',()=>resetDialogue(true));

const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){
    entry.target.classList.add('is-visible');
    observer.unobserve(entry.target);
  }
}),{threshold:.14});
$$('.reveal').forEach(el=>observer.observe(el));

updateSavedCounters();
updateProgress();
})();
