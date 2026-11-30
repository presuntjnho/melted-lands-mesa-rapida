const { HandlebarsApplicationMixin } = foundry.applications.api;

const seed = [
  {n:'Belim',t:'personagem',sexo:'Mulher',idade:27,classe:'Arqueóloga dos Ermos',ethos:'Elyseano',crenca:'Fundacionista',habitacao:'Elísio do Horto',a:'Preservar a história do Horto sem distorções.',s:[3,4,6,5,4],vit:13,sd:11,fu:7,ot:9,move:14,rea:10,pericias:'Atletismo 1; Análise de Ambiente 1; Memória 3; Navegação 1; Autocontrole 3; Gestão de Estresse 1',equipamento:'Facão; lança; faca de sobrevivência; máscara e proteção de couro.',armas:'Facão e lança.',img:'Belim.png'},
  {n:'Dadim',t:'personagem',sexo:'Homem',idade:29,classe:'Guia do Nevoeiro',ethos:'Elyseano',crenca:'Filhos da Promessa',habitacao:'Elísio do Horto',a:'Conduzir os seus em segurança.',s:[6,4,6,6,3],vit:14,sd:12,fu:6,ot:10,move:14,rea:10,pericias:'Atletismo 1; Combate Armado 1; Furtividade 1; Sobrevivência 3; Autocontrole 3; Percepção 1; Vigilância 1',equipamento:'Facão; lança; traje de proteção de guia; máscara e filtros.',armas:'Facão e lança.',img:'Dadim.png'},
  {n:'Joram',t:'personagem',sexo:'Homem',idade:22,classe:'Contrabandista',ethos:'Elyseano',crenca:'Fundacionista',habitacao:'Elísio do Horto',a:'Manter a comunidade unida e facilitar trocas.',s:[2,4,4,7,5],vit:11,sd:11,fu:7,ot:12,move:14,rea:14,pericias:'Navegação 1; Furtividade 3; Persuasão 1; Autocontrole 1; Lábia 2',equipamento:'Punhal; máscara; colete balístico leve; mochila modular e ferramentas de troca.',armas:'Punhal.',img:'Joram.png'},
  {n:'Lurim',t:'personagem',sexo:'Mulher',idade:23,classe:'Cirurgiã do Refugo',ethos:'Elyseano',crenca:'Filhos da Promessa',habitacao:'Elísio do Horto',a:'Preservar a vida, independentemente da crença.',s:[4,3,5,5,5],vit:15,sd:10,fu:9,ot:10,move:13,rea:8,pericias:'Combate Armado 1; Imunidade 2; Primeiros Socorros 3; Autocontrole 3; Gestão de Estresse 3; Persuasão 1',equipamento:'Faca utilitária; kit de primeiros socorros; ataduras e medicamentos; máscara.',armas:'Faca utilitária.',img:'Lurim.png'},
  {n:'Marim',t:'personagem',sexo:'Mulher',idade:26,classe:'Insana dos Ermos',ethos:'Elyseano',crenca:'Filhos da Promessa',habitacao:'Elísio do Horto',a:'Preservar a fé e compreender os mistérios do Nevoeiro.',s:[3,2,6,8,3],vit:12,sd:14,fu:6,ot:11,move:12,rea:8,pericias:'Imunidade 1; Esquiva 1; Entendimento Limiar 3; Memória 1; Navegação 1; Autocontrole 3; Percepção 1; Intimidação 1',equipamento:'Cajado de peregrinação; punhal; máscara de pano filtrado; artefatos místicos.',armas:'Cajado de peregrinação e punhal.',img:'Marim.png'},
  {n:'Nadum',t:'personagem',sexo:'Homem',idade:20,classe:'Caçador Fantasma',ethos:'Indefinida',crenca:'',habitacao:'Elísio do Horto',a:'Encontrar seu próprio lugar e proteger os companheiros.',s:[3,6,4,6,3],vit:14,sd:10,fu:6,ot:9,move:16,rea:10,pericias:'Atletismo 1; Arremesso e Arco 3; Pilotagem 1; Memória 1; Domínio de Animais 1; Rastreamento e Caça 3; Sobrevivência 1; Vigilância 1',equipamento:'Arco de caça; facão de sobrevivência; máscara e filtros; capa de sobrevivência.',armas:'Arco de caça e facão.',img:'Nadum.png'},
  {n:'Nalim',t:'personagem',sexo:'Mulher',idade:24,classe:'Guardiã de Elysium',ethos:'Elyseano',crenca:'Filhos da Promessa',habitacao:'Elísio do Horto',a:'Defender os habitantes e a união do Horto.',s:[6,2,3,5,6],vit:21,sd:8,fu:12,ot:11,move:12,rea:5,pericias:'Combate Armado 3; Esquiva 1; Vigor 2; Entendimento Limiar 1; Análise Social 1; Autocontrole 1; Gestão de Estresse 1; Liderança 2',equipamento:'Lança; escudo; armadura de couro reforçada; máscara e proteção.',armas:'Lança e escudo.',img:'Nalim.png'},
  {n:'Sarim',t:'personagem',sexo:'Indefinida',classe:'Saqueadora Urbana',ethos:'Indefinida',crenca:'',habitacao:'Elísio do Horto',a:'Descobrir o que existe além das fronteiras conhecidas.',s:[4,6,5,4,6],vit:15,sd:10,fu:6,ot:8,move:16,rea:10,pericias:'Armamento Pesado 1; Atletismo 1; Esquiva 1; Arremesso e Arco 2; Furtividade 3; Autocontrole 3; Percepção 1; Sobrevivência 1; Vigilância 2; Intimidação 1; Lábia 2; Persuasão 1',equipamento:'Foice curta; faca comum; respirador improvisado; kit de arrombamento e armadilhas.',armas:'Foice curta e faca.',img:'Sarim.png'},
  {n:'Tonim',t:'personagem',sexo:'Homem',idade:28,classe:'Engenheiro do Beat',ethos:'Elyseano',crenca:'Fundacionista',habitacao:'Elísio do Horto',a:'Preservar os conhecimentos técnicos da comunidade.',s:[5,4,6,6,4],vit:17,sd:10,fu:8,ot:7,move:13,rea:14,pericias:'Engenharia & Mecânica 3; Eletrônica & Tecnologia 3; Memória 1; Atletismo 1; Armamento Pesado 1; Gestão de Estresse 1',equipamento:'Machado de mão; ferramentas; rádio eletrônico; armadura de couro reforçada e kit de reparo.',armas:'Machado de mão.',img:'Tonim.png'},
  {n:'Zefim',t:'personagem',sexo:'Homem',idade:25,classe:'Incursor',ethos:'Elyseano',crenca:'Filhos da Promessa',habitacao:'Elísio do Horto',a:'Proteger o Horto e merecer a confiança de seu povo.',s:[4,5,3,5,5],vit:16,sd:8,fu:9,ot:10,move:15,rea:8,pericias:'Atletismo 1; Combate Armado 2; Vigor 1; Arremesso e Arco 2; Furtividade 3; Percepção 1; Rastreamento e Caça 1; Sobrevivência 1; Vigilância 1',equipamento:'Besta; facão de sobrevivência; couraça e armadura de couro; máscara e filtros.',armas:'Besta e facão.',img:'Zefim.png'},
  {n:'Zumam — A última anciã',t:'npc',a:'Serena; fala pausada. Ficha em vida, para retrospectivas.',p:'Memória; Persuasão; Análise Social; Autocontrole; Primeiros Socorros',e:'Rosário, xale, mãos de madeira.',s:[3,3,6,4,6],v:11,m:13,r:9,mo:7},
  {n:'Lulim — A menina desaparecida',t:'npc',a:'Curiosa; procura proteção quando assustada.',p:'Percepção; Furtividade; Performance',e:'Boneca de pano, flores.',s:[2,2,3,3,4],v:9,m:12,r:5,mo:4},
  {n:'Gadom — Comandante dos vigias',t:'npc',a:'Disciplinado; organiza retirada se necessário.',p:'Combate Armado; Vigilância; Liderança; Vigor; Intimidação',e:'Lança, escudo, corda, máscara.',s:[6,4,4,4,4],v:17,m:14,r:8,mo:7},
  {n:'Selam — A cuidadora',t:'npc',a:'Protetora; prioriza feridos.',p:'Primeiros Socorros; Imunidade; Análise de Ambiente; Autocontrole; Persuasão',e:'Ataduras, ervas, bolsa de cuidados.',s:[3,2,5,3,5],v:11,m:12,r:7,mo:5},
  {n:'Jucim — O entalhador',t:'npc',a:'Afável; evita confronto.',p:'Engenharia & Mecânica; Memória; Performance; Análise de Ambiente',e:'Formão, malho, madeira.',s:[4,3,5,2,4],v:13,m:13,r:8,mo:4},
  {n:'Nanam — A cozinheira',t:'npc',a:'Acolhedora; protege os mais frágeis.',p:'Sobrevivência; Análise Social; Persuasão; Vigor',e:'Panelas, concha, avental.',s:[3,1,3,2,5],v:11,m:11,r:4,mo:3},
  {n:'Totim — O explorador',t:'npc',a:'Pragmático; recua diante de ameaça superior.',p:'Navegação; Sobrevivência; Rastreamento e Caça; Vigilância; Atletismo',e:'Faca, corda, mochila, máscara.',s:[4,3,3,4,4],v:13,m:13,r:6,mo:6},
  {n:'Ravem — A guardiã das águas',t:'npc',a:'Metódica; protege as reservas.',p:'Engenharia & Mecânica; Análise de Ambiente; Sobrevivência; Vigilância',e:'Ferramentas, balde, registros.',s:[4,2,5,3,4],v:13,m:12,r:7,mo:5},
  {n:'Damem — A mãe de Lulim',t:'npc',a:'Aflita; insiste em procurar.',p:'Percepção; Persuasão; Autocontrole',e:'Agulha, linha, xale.',s:[3,2,2,3,4],v:11,m:12,r:4,mo:4},
  {n:'Varem — O guardador de histórias',t:'npc',a:'Reflexivo; busca evidências.',p:'Memória; Análise de Ambiente; Entendimento Limiar; Persuasão',e:'Livros, caderno, óculos.',s:[3,2,5,3,5],v:11,m:12,r:7,mo:5},
  {n:'Bodim — O pregador',t:'npc',a:'Convicto; tenta convencer antes de agir.',p:'Performance; Persuasão; Liderança; Análise Social; Autocontrole',e:'Rosário, vestes cerimoniais.',s:[3,2,4,3,6],v:11,m:12,r:6,mo:5}
];
const attrs=[{key:'fis',label:'FIS'},{key:'ref',label:'REF'},{key:'ast',label:'AST'},{key:'ins',label:'INS'},{key:'pre',label:'PRE'}];
const SYSTEM_ID='melted-lands-mesa-rapida';
const escapeHtml=value=>foundry.utils.escapeHTML(String(value??''));
function initialData(row){
  const [fis,ref,ast,ins,pre]=row.s??[0,0,0,0,0];
  const life=row.vit??row.v??(row.t==='npc'?10:0), morale=row.mo??0;
  return {
    identidade:{conceito:row.a??'',classe:row.classe??'',sexo:row.sexo??'',idade:row.idade??0,ethos:row.ethos??(row.t==='npc'?'Elyseano':''),crenca:row.crenca??'',habitacao:row.habitacao??(row.t==='npc'?'O Horto':''),proposito:row.a??'',tradicao:row.t==='npc'?'Religiao da Promessa':''},
    atributos:{fis,ref,ast,ins,pre},pericias:row.pericias??row.p??'',
    vitalidade:{value:life,max:life},sanidade:{value:row.sd??0,max:row.sd??0},furia:{atual:row.fu??0,max:row.fu??0},otimismo:{atual:row.ot??0,max:row.ot??0},
    movimento:row.move??row.m??12,reacao:row.rea??row.r??5,protecao:row.prot??0,absorcao:row.abs??0,moral:morale,equipamento:row.equipamento??row.e??'',armas:row.armas??'',notas:row.notas??''
  };
}

async function pedirConfirmacao(actor, button){
  const attr=button.dataset.atributo||'fis';
  const skill=Number(button.dataset.pericia||0);
  const attributeValue=Number(actor.system.atributos?.[attr]||0);
  const pool=Math.max(1,attributeValue+skill);
  const nd=Math.max(1,Number(button.dataset.nd||2));
  const pending={actorUuid:actor.uuid,actorName:actor.name,attribute:attr,attributeValue,skill,nd,pool};
  const content=`<section class="mlq-roll-confirmation"><h3>Confirmação de ajuda ou bônus</h3><p><b>${escapeHtml(actor.name)}</b> · ${attr.toUpperCase()} ${attributeValue} + perícia ${skill} · ND ${nd} · reserva base ${pool}d6</p><p>Houve ajuda ou bônus circunstancial para este teste?</p><label>Dados extras de bônus<input class="mlq-bonus-count" type="number" min="1" max="20" step="1" value="1"></label><div class="mlq-roll-actions"><button type="button" data-mlq-bonus="yes">Sim, rolar dados extras</button><button type="button" data-mlq-bonus="no">Não houve bônus</button></div></section>`;
  await ChatMessage.create({speaker:ChatMessage.getSpeaker({actor}),content,flags:{[SYSTEM_ID]:{pendingTest:pending,resolved:false}}});
}

Hooks.on('renderChatMessageHTML',(message,html)=>{
  const pending=message.getFlag(SYSTEM_ID,'pendingTest');
  if(!pending||message.getFlag(SYSTEM_ID,'resolved'))return;
  const card=html.querySelector('.mlq-roll-confirmation');
  if(!card)return;
  card.addEventListener('click',async event=>{
    const button=event.target.closest('[data-mlq-bonus]');
    if(!button)return;
    event.preventDefault();
    if(message.getFlag(SYSTEM_ID,'resolved'))return;
    const actor=await fromUuid(pending.actorUuid);
    if(!actor){ui.notifications.warn('Não foi possível localizar o personagem deste teste.');return;}
    if(!game.user.isGM&&!actor.testUserPermission(game.user,CONST.DOCUMENT_OWNERSHIP_LEVELS.OWNER)){
      ui.notifications.warn('Somente o Mestre ou alguém que controla este personagem pode confirmar o bônus.');
      return;
    }
    const hasBonus=button.dataset.mlqBonus==='yes';
    const requested=Number.parseInt(card.querySelector('.mlq-bonus-count')?.value,10)||1;
    const bonusDice=hasBonus?Math.min(20,Math.max(1,requested)):0;
    await message.setFlag(SYSTEM_ID,'resolved',true);
    await message.update({content:`<section class="mlq-roll-confirmation mlq-roll-resolved"><b>Confirmação registrada:</b> ${hasBonus?`${bonusDice}d6 extra(s) por ajuda/bônus circunstancial.`:'sem ajuda ou bônus circunstancial.'} A rolagem final foi enviada ao chat.</section>`});
    const formula=bonusDice?`${pending.pool}d6 + ${bonusDice}d6`:`${pending.pool}d6`;
    const roll=await (new Roll(formula)).evaluate();
    const faces=roll.dice.flatMap(d=>d.results.map(r=>r.result));
    const successes=faces.filter(value=>value>=5).length;
    const outcome=successes>=pending.nd?'SUCESSO':'FALHA';
    await roll.toMessage({speaker:message.speaker,flavor:`<b>${escapeHtml(pending.actorName)}</b> · ${pending.attribute.toUpperCase()} ${pending.attributeValue} + perícia ${pending.skill} · ${pending.pool}d6 base${bonusDice?` + ${bonusDice}d6 de bônus`:''} · ND ${pending.nd}<br>Dados: ${faces.join(', ')} · ${successes} sucesso(s) · <b>${outcome}</b>`});
  });
});

class MLQuickSheet extends HandlebarsApplicationMixin(foundry.applications.sheets.ActorSheetV2){
 static DEFAULT_OPTIONS={classes:['ml-quick-sheet'],tag:'form',position:{width:700,height:760},window:{resizable:true},form:{submitOnChange:true,closeOnSubmit:false},actions:{roll(_event,target){const root=this.element;target.dataset.atributo=root.querySelector('#mlq-attribute').value;target.dataset.pericia=root.querySelector('#mlq-skill').value;target.dataset.nd=root.querySelector('#mlq-nd').value;return pedirConfirmacao(this.actor,target);}}};
 static PARTS={body:{template:'systems/melted-lands-mesa-rapida/templates/actors/quick-sheet.hbs',scrollable:['']}};
 async _prepareContext(options){return {...await super._prepareContext(options),actor:this.actor,system:this.actor.system,isNpc:this.actor.type==='npc',editable:this.isEditable,attrs};}
 async _onChangeForm(_form,event){const input=event.target;if(!input?.name)return;await this.actor.update({[input.name]:input.type==='number'?Number(input.value):input.value});}
 async _processSubmitData(){return {};}
}

Hooks.once('init',()=>{
  const fields=foundry.data.fields;
  class QuickActorModel extends foundry.abstract.TypeDataModel {
    static defineSchema(){return {
      identidade:new fields.ObjectField({initial:{conceito:'',classe:'',sexo:'',idade:0,ethos:'',crenca:'',habitacao:'',proposito:'',tradicao:''}}),
      atributos:new fields.ObjectField({initial:{fis:0,ref:0,ast:0,ins:0,pre:0}}),
      pericias:new fields.StringField({initial:''}),
      vitalidade:new fields.ObjectField({initial:{value:0,max:0}}),sanidade:new fields.ObjectField({initial:{value:0,max:0}}),
      furia:new fields.ObjectField({initial:{atual:0,max:0}}),otimismo:new fields.ObjectField({initial:{atual:0,max:0}}),
      movimento:new fields.NumberField({initial:0}),reacao:new fields.NumberField({initial:0}),
      protecao:new fields.NumberField({initial:0}),absorcao:new fields.NumberField({initial:0}),moral:new fields.NumberField({initial:0}),
      equipamento:new fields.StringField({initial:''}),armas:new fields.StringField({initial:''}),notas:new fields.StringField({initial:''})
    };}
  }
  CONFIG.Actor.dataModels.personagem=QuickActorModel;
  CONFIG.Actor.dataModels.npc=QuickActorModel;
  foundry.applications.apps.DocumentSheetConfig.registerSheet(Actor,'melted-lands-mesa-rapida',MLQuickSheet,{types:['personagem','npc'],makeDefault:true,label:'Melted Lands — Mesa Rápida'});
});

Hooks.once('ready',async()=>{
  if(!game.user.isGM)return;
  const pending=seed.filter(row=>!game.actors.some(a=>a.name===row.n));
  const refresh=seed.filter(row=>{
    const actor=game.actors.find(a=>a.name===row.n);
    return actor && row.t==='personagem' && !actor.system.identidade?.classe && Object.values(actor.system.atributos??{}).every(value=>Number(value)===0);
  });
  const repairVitality=seed.filter(row=>{
    const actor=game.actors.find(a=>a.name===row.n);
    const life=Number(row.vit??row.v??0);
    return actor && life>0 && Number(actor.system.vitalidade?.max??0)===0;
  });
  if(pending.length) await Actor.createDocuments(pending.map(row=>({name:row.n,type:row.t,img:row.img?'systems/melted-lands-mesa-rapida/assets/portraits/'+row.img:undefined,system:initialData(row)})));
  for(const row of refresh){
    const actor=game.actors.find(a=>a.name===row.n);
    await actor.update({img:'systems/melted-lands-mesa-rapida/assets/portraits/'+row.img,system:initialData(row)});
  }
  for(const row of repairVitality){
    const actor=game.actors.find(a=>a.name===row.n);
    const life=Number(row.vit??row.v);
    await actor.update({'system.vitalidade':{value:life,max:life}});
  }
  if(pending.length||refresh.length||repairVitality.length) ui.notifications.info('Mesa Rapida: '+(pending.length+refresh.length)+' fichas adicionadas ou preenchidas; Vitalidade corrigida em '+repairVitality.length+' ator(es).');
});
