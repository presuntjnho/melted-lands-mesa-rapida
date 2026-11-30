const SYSTEM_ID = 'melted-lands-mesa-rapida';
const ATTRIBUTES = [
  ['fis', 'Físico (FIS)', 'furia'], ['ref', 'Reflexo (REF)', 'furia'],
  ['ast', 'Astúcia (AST)', 'otimismo'], ['ins', 'Instinto (INS)', 'otimismo'],
  ['pre', 'Presença (PRE)', 'otimismo']
];
const SKILLS_BY_ATTRIBUTE = {
  fis: ['Armamento Pesado','Atletismo','Combate Armado','Imobilização','Imunidade','Luta','Vigor'],
  ref: ['Acrobacia','Armas de Fogo','Arremesso e Arco','Esquiva','Fechaduras e Armadilhas','Furtividade','Pilotagem'],
  ast: ['Análise de Ambiente','Eletrônica & Tecnologia','Engenharia & Mecânica','Entendimento Limiar','Memória','Navegação','Primeiros Socorros'],
  ins: ['Análise Social','Autocontrole','Domínio de Animais','Percepção','Rastreamento e Caça','Sobrevivência','Vigilância'],
  pre: ['Gestão de Estresse','Intimidação','Lábia','Liderança','Performance','Persuasão','Sedução']
};
const esc = value => foundry.utils.escapeHTML(String(value ?? ''));
const resourceValue = (actor, key) => Number(actor.system[key]?.atual ?? 0);
const resourceName = key => key === 'furia' ? 'Fúria' : 'Otimismo';
const ownersOf = actor => game.users.filter(u => u.active && actor.testUserPermission(u, CONST.DOCUMENT_OWNERSHIP_LEVELS.OWNER));
const permitted = actor => game.user.isGM || actor.testUserPermission(game.user, CONST.DOCUMENT_OWNERSHIP_LEVELS.OWNER);
const normalizeSkill = value => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[&/]/g,' e ').replace(/\s+/g,' ').trim().toLocaleLowerCase('pt-BR');
function trainedSkillLevels(actor) {
  const levels = new Map();
  for (const entry of String(actor.system.pericias ?? '').split(/[;\n]/)) {
    const match = entry.trim().match(/^(.*?)\s+(\d+)$/);
    if (match) levels.set(normalizeSkill(match[1]), Number(match[2]));
  }
  return levels;
}
function refreshSkillOptions(root) {
  const actorId = root.querySelector('[name="actor"]')?.value?.split('.').at(-1);
  const actor = game.actors.get(actorId);
  const attribute = root.querySelector('[name="attribute"]')?.value;
  const select = root.querySelector('[name="skill"]');
  if (!actor || !select || !SKILLS_BY_ATTRIBUTE[attribute]) return;
  const levels = trainedSkillLevels(actor);
  select.innerHTML = SKILLS_BY_ATTRIBUTE[attribute].map(name => {
    const level = levels.get(normalizeSkill(name)) ?? 0;
    return `<option value="${esc(name)}" data-level="${level}">${esc(name)} (${level})</option>`;
  }).join('');
}

function dialog(title, content, buttonLabel, callback) {
  new Dialog({title, content, buttons: {confirm: {label: buttonLabel, callback}, cancel: {label: 'Cancelar'}}, default: 'confirm'}).render(true);
}

function askForTest() {
  if (!game.user.isGM) return ui.notifications.warn('A macro Solicitar Teste é exclusiva do Mestre.');
  const actors = game.actors.filter(a => ['personagem', 'npc'].includes(a.type));
  const selected = canvas.tokens.controlled[0]?.actor;
  if (!actors.length) return ui.notifications.warn('Não há fichas de personagem ou PNJ neste mundo.');
  const actorOptions = actors.map(a => `<option value="${esc(a.uuid)}" ${a.uuid === selected?.uuid ? 'selected' : ''}>${esc(a.name)}</option>`).join('');
  const attrOptions = ATTRIBUTES.map(([key, label]) => `<option value="${key}">${label}</option>`).join('');
  const content = `<form class="mlq-dialog"><label>Ficha do jogador/PNJ<select name="actor">${actorOptions}</select></label><label>Teste<input name="testName" value="Teste de perícia" required></label><label>Atributo<select name="attribute">${attrOptions}</select></label><label>Perícia<select name="skill"></select></label><label>ND (sucessos necessários)<input name="nd" type="number" min="1" value="2"></label></form>`;
  new Dialog({title:'Solicitar teste a jogador',content,buttons:{confirm:{label:'Enviar solicitação',callback:async html=>{
    const actor = await fromUuid(html.find('[name="actor"]').val());
    if (!actor) return ui.notifications.warn('Selecione uma ficha válida.');
    const attribute = html.find('[name="attribute"]').val();
    const attributeValue = Number(actor.system.atributos?.[attribute] ?? 0);
    const skillSelect = html.find('[name="skill"]')[0];
    const skillName = skillSelect?.value || '';
    const skill = Math.max(0, Number(skillSelect?.selectedOptions?.[0]?.dataset.level) || 0);
    const nd = Math.max(1, Number(html.find('[name="nd"]').val()) || 1);
    const test = {actorUuid: actor.uuid, actorName: actor.name, name: html.find('[name="testName"]').val() || 'Teste', attribute, attributeValue, skill, skillName, nd, pool: Math.max(1, attributeValue + skill)};
    const recipients = ownersOf(actor).map(u => u.id);
    if (!recipients.length) return ui.notifications.warn('A ficha não tem jogador controlador ativo. Configure a propriedade da ficha para o jogador.');
    const content = `<section class="mlq-test-request"><h3>Teste solicitado pelo Mestre</h3><p><b>${esc(test.actorName)}</b>: ${esc(test.name)} — ${attribute.toUpperCase()} ${attributeValue} + ${esc(skillName)} ${skill}; ND ${nd}; reserva ${test.pool}d6.</p><p>Antes: 1 ponto de Fúria (FIS/REF) ou Otimismo (AST/INS/PRE) por +1d6. Depois: 2 pontos por +1d6.</p><button type="button" data-mlq-answer>Escolher gastos e rolar</button></section>`;
    await ChatMessage.create({speaker: ChatMessage.getSpeaker({actor}), content, whisper: [...new Set([...recipients, game.user.id])], flags: {[SYSTEM_ID]: {testRequest: test, resolved: false}}});
  }}},default:'confirm',render:html=>{
    const root=html[0]??html;
    const actorSelect=root.querySelector('[name="actor"]');
    const attributeSelect=root.querySelector('[name="attribute"]');
    actorSelect?.addEventListener('change',()=>refreshSkillOptions(root));
    attributeSelect?.addEventListener('change',()=>refreshSkillOptions(root));
    refreshSkillOptions(root);
  }}).render(true);
}

async function playerPreRoll(actor, test, requestMessage) {
  const resource = ATTRIBUTES.find(([key]) => key === test.attribute)[2];
  const available = resourceValue(actor, resource);
  const content = `<form class="mlq-dialog"><p><b>${esc(test.name)}</b> — ${test.attribute.toUpperCase()} ${test.attributeValue} + ${esc(test.skillName)} ${test.skill}; ND ${test.nd}; reserva base <b>${test.pool}d6</b>.</p><p>${resourceName(resource)} disponível: <b>${available}</b>. Antes da rolagem, 1 ponto compra +1d6. Depois da rolagem, cada +1d6 custa 2 pontos.</p><label>Gastar agora<input name="preSpend" type="number" min="0" max="${available}" value="0"></label></form>`;
  dialog('Gastos antes da rolagem', content, 'Gastar e rolar', async html => {
    if (!permitted(actor)) return ui.notifications.warn('Somente o Mestre ou quem controla a ficha pode rolar por este personagem.');
    if (requestMessage.getFlag(SYSTEM_ID, 'resolved')) return;
    const spend = Math.max(0, Math.min(available, Number(html.find('[name="preSpend"]').val()) || 0));
    if (spend) await actor.update({[`system.${resource}.atual`]: available - spend});
    const roll = await (new Roll(`${test.pool + spend}d6`)).evaluate();
    const faces = roll.dice.flatMap(d => d.results.map(r => r.result));
    const successes = faces.filter(n => n >= 5).length;
    await roll.toMessage({speaker: ChatMessage.getSpeaker({actor}), flavor: 'Rolagem inicial do teste', whisper: [...new Set([...ownersOf(actor).map(u => u.id), game.user.id])]});
    // A resposta é publicada como um novo card do jogador, preservando o pedido original.
    const state = {actorUuid: actor.uuid, test, resource, preSpend: spend, faces, finalized: false};
    const remain = resourceValue(actor, resource);
    const card = `<section class="mlq-test-result"><h3>Resultado: ${esc(test.name)}</h3><p>${esc(actor.name)} — dados: <b>${faces.join(', ')}</b> (${successes} sucesso(s) de 5+). Resultado provisório: <b>${successes >= test.nd ? 'SUCESSO' : 'FALHA'}</b> (ND ${test.nd}).</p><p>Você pode gastar ${resourceName(resource)} após a rolagem: 2 pontos por +1d6. Disponível: ${remain}. O Mestre pode confirmar ajuda ou bônus circunstancial abaixo.</p><label>${resourceName(resource)} para gastar agora<input data-mlq-spend type="number" min="0" max="${remain}" step="2" value="0"></label><label>Dados circunstanciais confirmados pelo Mestre ou jogador<input data-mlq-situational type="number" min="0" max="20" value="0"></label><button type="button" data-mlq-finalize>Confirmar gastos finais</button></section>`;
    const recipients = ownersOf(actor).map(u => u.id);
    await ChatMessage.create({speaker: ChatMessage.getSpeaker({actor}), content: card, whisper: [...new Set([...recipients, game.user.id])], flags: {[SYSTEM_ID]: {testResult: state}}});
  });
}

Hooks.on('renderChatMessageHTML', (message, html) => {
  const request = message.getFlag(SYSTEM_ID, 'testRequest');
  if (request && !message.getFlag(SYSTEM_ID, 'resolved')) {
    html.querySelector('[data-mlq-answer]')?.addEventListener('click', async event => {
      event.preventDefault();
      event.currentTarget.disabled = true;
      const actor = await fromUuid(request.actorUuid);
      if (!actor || !permitted(actor)) return ui.notifications.warn('Somente o Mestre ou quem controla a ficha pode responder.');
      playerPreRoll(actor, request, message);
    }, {once: true});
  }
  const state = message.getFlag(SYSTEM_ID, 'testResult');
  if (!state || state.finalized) return;
  html.querySelector('[data-mlq-finalize]')?.addEventListener('click', async event => {
    event.preventDefault();
      event.currentTarget.disabled = true;
    const actor = await fromUuid(state.actorUuid);
    if (!actor) return ui.notifications.warn('A ficha deste teste não foi localizada.');
    if (!permitted(actor)) return ui.notifications.warn('Somente o Mestre ou quem controla a ficha pode confirmar este card.');
    const card = html.querySelector('.mlq-test-result');
    const available = resourceValue(actor, state.resource);
    const spend = Math.min(available, Math.max(0, Number(card.querySelector('[data-mlq-spend]')?.value) || 0));
    const postDice = Math.floor(spend / 2);
    const situational = Math.min(20, Math.max(0, Number(card.querySelector('[data-mlq-situational]')?.value) || 0));
    if (spend) await actor.update({[`system.${state.resource}.atual`]: available - spend});
    const extraDice = postDice + situational;
    let extraFaces = [];
    if (extraDice) {
      const extraRoll = await (new Roll(`${extraDice}d6`)).evaluate();
      extraFaces = extraRoll.dice.flatMap(d => d.results.map(r => r.result));
      await extraRoll.toMessage({speaker: ChatMessage.getSpeaker({actor}), flavor: 'Dados adicionais do teste', whisper: message.whisper});
    }
    const faces = [...state.faces, ...extraFaces];
    const successes = faces.filter(n => n >= 5).length;
    const passed = successes >= state.test.nd;
    state.finalized = true;
    await message.setFlag(SYSTEM_ID, 'testResult', state);
    await message.update({content: `<section class="mlq-test-result mlq-roll-resolved"><h3>Teste concluído: ${esc(state.test.name)}</h3><p>${esc(actor.name)} — dados: <b>${faces.join(', ')}</b> (${successes} sucesso(s) de 5+; ND ${state.test.nd})</p><p><b>${passed ? 'SUCESSO' : 'FALHA'}</b>. ${resourceName(state.resource)} gastos: ${state.preSpend} antes e ${spend} depois; dados circunstanciais: ${situational}.</p></section>`});
  });
});

Hooks.once('ready', async () => {
  game.system.api ??= {};
  game.system.api.requestTest = askForTest;
  if (!game.user.isGM) return;
  const name = 'Melted Lands | Solicitar Teste';
  if (game.macros.some(m => m.name === name)) return;
  await Macro.create({name, type: 'script', img: 'icons/dice/d6black.svg', command: 'game.system.api.requestTest();', folder: null});
  ui.notifications.info('Macro criada: Melted Lands | Solicitar Teste. Arraste-a para a barra de macros.');
});
