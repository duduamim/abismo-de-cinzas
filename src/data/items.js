// Dados de itens: classes, bases, afixos, únicos e moedas.
// Tudo é original (nomes e valores), apenas inspirado no gênero ARPG.

export const RARITIES = {
  normal: { id: 'normal', label: 'Normal', color: '#c8c8c8' },
  magic: { id: 'magic', label: 'Mágico', color: '#8888ff' },
  rare: { id: 'rare', label: 'Raro', color: '#ffff77' },
  unique: { id: 'unique', label: 'Único', color: '#af6025' },
  currency: { id: 'currency', label: 'Orbe', color: '#d8c890' },
  gem: { id: 'gem', label: 'Gema', color: '#3ab8a8' },
};

export const CLASSES = {
  helmet: { name: 'Elmo', slots: ['helmet'], group: 'armour', w: 2, h: 2 },
  body: { name: 'Armadura Corporal', slots: ['body'], group: 'armour', w: 2, h: 3 },
  gloves: { name: 'Luvas', slots: ['gloves'], group: 'armour', w: 2, h: 2 },
  boots: { name: 'Botas', slots: ['boots'], group: 'armour', w: 2, h: 2 },
  shield: { name: 'Escudo', slots: ['offhand'], group: 'armour', w: 2, h: 2 },
  focus: { name: 'Foco', slots: ['offhand'], group: 'armour', w: 2, h: 2 },
  belt: { name: 'Cinto', slots: ['belt'], group: 'jewel', w: 2, h: 1 },
  amulet: { name: 'Amuleto', slots: ['amulet'], group: 'jewel', w: 1, h: 1 },
  ring: { name: 'Anel', slots: ['ring1', 'ring2'], group: 'jewel', w: 1, h: 1 },
  sword: { name: 'Espada de Uma Mão', slots: ['weapon'], group: 'weapon', w: 1, h: 3 },
  mace: { name: 'Maça de Uma Mão', slots: ['weapon'], group: 'weapon', w: 2, h: 3 },
  axe2: { name: 'Machado de Duas Mãos', slots: ['weapon'], group: 'weapon', w: 2, h: 4, twoHanded: true },
  bow: { name: 'Arco', slots: ['weapon'], group: 'weapon', w: 2, h: 4, twoHanded: true, ranged: true },
  staff: { name: 'Cajado de Duas Mãos', slots: ['weapon'], group: 'weapon', w: 2, h: 4, twoHanded: true, ranged: true, magic: true },
  wand: { name: 'Varinha', slots: ['weapon'], group: 'weapon', w: 1, h: 2, ranged: true, magic: true },
  flask: { name: 'Frasco de Vida', slots: ['flask1', 'flask2'], group: 'flask', w: 1, h: 2 },
  currency: { name: 'Orbe', slots: [], group: 'currency', w: 1, h: 1 },
  gem: { name: 'Gema de Habilidade', slots: ['skill1', 'skill2', 'skill3', 'skill4'], group: 'gem', w: 1, h: 1 },
};

const b = (o) => o;

export const BASES = [
  // Elmos
  b({ id: 'h_hood', cls: 'helmet', name: 'Capuz Puído', g: 'm', lvl: 1, def: { evasion: 18 }, icon: 'hood', tint: '#6b5a48' }),
  b({ id: 'h_iron', cls: 'helmet', name: 'Elmo de Ferro Batido', g: 'm', lvl: 1, def: { armour: 22 }, icon: 'helm', tint: '#7d7d84' }),
  b({ id: 'h_tiara', cls: 'helmet', name: 'Tiara de Osso', g: 'f', lvl: 1, def: { es: 12 }, icon: 'circlet', tint: '#d8cfb8' }),
  b({ id: 'h_plate', cls: 'helmet', name: 'Elmo de Placas Fundidas', g: 'm', lvl: 14, def: { armour: 62 }, icon: 'helm', tint: '#9a8a70' }),
  b({ id: 'h_hunter', cls: 'helmet', name: 'Capuz do Caçador', g: 'm', lvl: 14, def: { evasion: 58 }, icon: 'hood', tint: '#3f4a35' }),
  b({ id: 'h_crown', cls: 'helmet', name: 'Coroa Ritualística', g: 'f', lvl: 14, def: { es: 32 }, icon: 'circlet', tint: '#c8a850' }),
  // Armaduras
  b({ id: 'b_doublet', cls: 'body', name: 'Gibão Remendado', g: 'm', lvl: 1, def: { evasion: 30 }, icon: 'vest', tint: '#6b4e36' }),
  b({ id: 'b_mail', cls: 'body', name: 'Cota Enferrujada', g: 'f', lvl: 1, def: { armour: 40 }, icon: 'plate', tint: '#7d6a5a' }),
  b({ id: 'b_robe', cls: 'body', name: 'Túnica de Acólito', g: 'f', lvl: 1, def: { es: 22 }, icon: 'robe', tint: '#4a3a5a' }),
  b({ id: 'b_war', cls: 'body', name: 'Couraça de Guerra', g: 'f', lvl: 16, def: { armour: 125 }, icon: 'plate', tint: '#a09a92' }),
  b({ id: 'b_shadow', cls: 'body', name: 'Manto Sombrio', g: 'm', lvl: 16, def: { evasion: 118 }, icon: 'vest', tint: '#3a3340' }),
  b({ id: 'b_seer', cls: 'body', name: 'Vestes do Vidente', g: 'f', lvl: 16, def: { es: 62 }, icon: 'robe', tint: '#2a3a6a' }),
  // Luvas
  b({ id: 'g_leather', cls: 'gloves', name: 'Luvas de Couro', g: 'f', lvl: 1, def: { evasion: 12 }, icon: 'gloves', tint: '#6b4e36' }),
  b({ id: 'g_iron', cls: 'gloves', name: 'Manoplas de Ferro', g: 'f', lvl: 1, def: { armour: 15 }, icon: 'gauntlets', tint: '#7d7d84' }),
  b({ id: 'g_silk', cls: 'gloves', name: 'Luvas de Seda', g: 'f', lvl: 1, def: { es: 8 }, icon: 'gloves', tint: '#5a4a7a' }),
  b({ id: 'g_war', cls: 'gloves', name: 'Manoplas de Guerra', g: 'f', lvl: 18, def: { armour: 48 }, icon: 'gauntlets', tint: '#a09a92' }),
  b({ id: 'g_stalker', cls: 'gloves', name: 'Luvas do Espreitador', g: 'f', lvl: 18, def: { evasion: 44 }, icon: 'gloves', tint: '#3a3340' }),
  // Botas
  b({ id: 'f_worn', cls: 'boots', name: 'Botas Gastas', g: 'f', lvl: 1, def: { evasion: 12 }, icon: 'boots', tint: '#6b4e36' }),
  b({ id: 'f_greaves', cls: 'boots', name: 'Grevas de Ferro', g: 'f', lvl: 1, def: { armour: 15 }, icon: 'greaves', tint: '#7d7d84' }),
  b({ id: 'f_sandals', cls: 'boots', name: 'Sandálias de Linho', g: 'f', lvl: 1, def: { es: 8 }, icon: 'boots', tint: '#a89a7a' }),
  b({ id: 'f_war', cls: 'boots', name: 'Grevas de Guerra', g: 'f', lvl: 18, def: { armour: 48 }, icon: 'greaves', tint: '#a09a92' }),
  b({ id: 'f_stalker', cls: 'boots', name: 'Botas do Espreitador', g: 'f', lvl: 18, def: { evasion: 44 }, icon: 'boots', tint: '#3a3340' }),
  // Mão secundária
  b({ id: 's_buckler', cls: 'shield', name: 'Broquel de Madeira', g: 'm', lvl: 1, def: { armour: 18 }, icon: 'buckler', tint: '#7a5a3a' }),
  b({ id: 's_tower', cls: 'shield', name: 'Escudo de Torre', g: 'm', h: 3, lvl: 12, def: { armour: 70 }, icon: 'tower', tint: '#8a8070' }),
  b({ id: 'o_focus', cls: 'focus', name: 'Foco de Cristal', g: 'm', lvl: 1, def: { es: 14 }, icon: 'focus', tint: '#7ab0d0' }),
  // Joias
  b({ id: 'belt_rope', cls: 'belt', name: 'Cinto de Corda', g: 'm', lvl: 1, implicits: [{ stat: 'life', min: 10, max: 15 }], icon: 'belt', tint: '#8a7a5a' }),
  b({ id: 'belt_heavy', cls: 'belt', name: 'Cinturão Pesado', g: 'm', lvl: 8, implicits: [{ stat: 'str', min: 15, max: 20 }], icon: 'belt', tint: '#5a4030' }),
  b({ id: 'a_amber', cls: 'amulet', name: 'Amuleto de Âmbar', g: 'm', lvl: 1, implicits: [{ stat: 'str', min: 10, max: 16 }], icon: 'amulet', tint: '#e0a030' }),
  b({ id: 'a_jade', cls: 'amulet', name: 'Amuleto de Jade', g: 'm', lvl: 1, implicits: [{ stat: 'dex', min: 10, max: 16 }], icon: 'amulet', tint: '#50c080' }),
  b({ id: 'a_lapis', cls: 'amulet', name: 'Amuleto de Lápis-lazúli', g: 'm', lvl: 1, implicits: [{ stat: 'int', min: 10, max: 16 }], icon: 'amulet', tint: '#4a6ae0' }),
  b({ id: 'r_iron', cls: 'ring', name: 'Anel de Ferro', g: 'm', lvl: 1, implicits: [{ stat: 'attack_phys', min: [1, 1], max: [4, 4] }], icon: 'ring', tint: '#9a9a9a' }),
  b({ id: 'r_ruby', cls: 'ring', name: 'Anel de Rubi', g: 'm', lvl: 1, implicits: [{ stat: 'res_fire', min: 10, max: 15 }], icon: 'ring', tint: '#e04040', gem: true }),
  b({ id: 'r_sapphire', cls: 'ring', name: 'Anel de Safira', g: 'm', lvl: 1, implicits: [{ stat: 'res_cold', min: 10, max: 15 }], icon: 'ring', tint: '#4070e0', gem: true }),
  b({ id: 'r_topaz', cls: 'ring', name: 'Anel de Topázio', g: 'm', lvl: 1, implicits: [{ stat: 'res_light', min: 10, max: 15 }], icon: 'ring', tint: '#e0d040', gem: true }),
  // Armas
  b({ id: 'w_sword', cls: 'sword', name: 'Espada Lascada', g: 'f', lvl: 1, weapon: { min: 6, max: 11, aps: 1.45, crit: 5, range: 1.5 }, icon: 'sword', tint: '#a0a0a8' }),
  b({ id: 'w_gladius', cls: 'sword', name: 'Gládio de Bronze', g: 'm', lvl: 12, weapon: { min: 15, max: 26, aps: 1.5, crit: 5, range: 1.5 }, icon: 'sword', tint: '#c09050' }),
  b({ id: 'w_mace', cls: 'mace', name: 'Clava Cravejada', g: 'f', lvl: 1, weapon: { min: 8, max: 13, aps: 1.3, crit: 5, range: 1.5 }, icon: 'mace', tint: '#7a6050' }),
  b({ id: 'w_axe', cls: 'axe2', name: 'Machado do Lenhador', g: 'm', lvl: 4, weapon: { min: 16, max: 30, aps: 1.1, crit: 5, range: 1.7 }, icon: 'axe', tint: '#8a8a90' }),
  b({ id: 'w_bow', cls: 'bow', name: 'Arco Curvo', g: 'm', lvl: 1, weapon: { min: 7, max: 14, aps: 1.2, crit: 6, range: 7 }, icon: 'bow', tint: '#8a6a40' }),
  b({ id: 'w_longbow', cls: 'bow', name: 'Arco Longo de Teixo', g: 'm', lvl: 15, weapon: { min: 16, max: 32, aps: 1.15, crit: 6.5, range: 7.5 }, icon: 'bow', tint: '#5a3a20' }),
  // ---- Bases de nível alto ----
  b({ id: 'h_plate3', cls: 'helmet', name: 'Elmo do Juramento', g: 'm', lvl: 28, def: { armour: 118 }, icon: 'helm', tint: '#aeb4c0' }),
  b({ id: 'h_hood3', cls: 'helmet', name: 'Capuz da Meia-noite', g: 'm', lvl: 28, def: { evasion: 110 }, icon: 'hood', tint: '#2a3048' }),
  b({ id: 'h_crown3', cls: 'helmet', name: 'Diadema Estelar', g: 'm', lvl: 28, def: { es: 58 }, icon: 'circlet', tint: '#a8d0f0' }),
  b({ id: 'b_plate3', cls: 'body', name: 'Couraça do Mártir', g: 'f', lvl: 30, def: { armour: 235 }, icon: 'plate', tint: '#c49a4a' }),
  b({ id: 'b_vest3', cls: 'body', name: 'Gibão de Serpe', g: 'm', lvl: 30, def: { evasion: 220 }, icon: 'vest', tint: '#4a6a4a' }),
  b({ id: 'b_robe3', cls: 'body', name: 'Vestes do Vazio', g: 'f', lvl: 30, def: { es: 112 }, icon: 'robe', tint: '#5a2a7a' }),
  b({ id: 'b_plate4', cls: 'body', name: 'Armadura do Abismo', g: 'f', lvl: 46, def: { armour: 390 }, icon: 'plate', tint: '#5a5a78' }),
  b({ id: 'g_plate3', cls: 'gloves', name: 'Manoplas do Juramento', g: 'f', lvl: 30, def: { armour: 88 }, icon: 'gauntlets', tint: '#aeb4c0' }),
  b({ id: 'g_stalk3', cls: 'gloves', name: 'Garras de Serpe', g: 'f', lvl: 30, def: { evasion: 82 }, icon: 'gloves', tint: '#4a6a4a' }),
  b({ id: 'g_silk3', cls: 'gloves', name: 'Luvas do Vidente', g: 'f', lvl: 22, def: { es: 30 }, icon: 'gloves', tint: '#2a3a6a' }),
  b({ id: 'f_plate3', cls: 'boots', name: 'Grevas do Juramento', g: 'f', lvl: 30, def: { armour: 88 }, icon: 'greaves', tint: '#aeb4c0' }),
  b({ id: 'f_stalk3', cls: 'boots', name: 'Botas de Serpe', g: 'f', lvl: 30, def: { evasion: 82 }, icon: 'boots', tint: '#4a6a4a' }),
  b({ id: 'f_silk3', cls: 'boots', name: 'Sandálias do Vidente', g: 'f', lvl: 22, def: { es: 30 }, icon: 'boots', tint: '#2a3a6a' }),
  b({ id: 's_tower3', cls: 'shield', name: 'Égide do Mártir', g: 'f', h: 3, lvl: 28, def: { armour: 150 }, icon: 'tower', tint: '#c49a4a' }),
  b({ id: 'o_focus3', cls: 'focus', name: 'Olho do Abismo', g: 'm', lvl: 24, def: { es: 46 }, icon: 'focus', tint: '#a060e0' }),
  b({ id: 'r_onyx', cls: 'ring', name: 'Anel de Ônix', g: 'm', lvl: 20, implicits: [{ stat: 'res_chaos', min: 7, max: 11 }], icon: 'ring', tint: '#6a4a8a', gem: true }),
  b({ id: 'w_sword3', cls: 'sword', name: 'Lâmina do Juramento', g: 'f', lvl: 24, weapon: { min: 27, max: 46, aps: 1.5, crit: 5.5, range: 1.5 }, icon: 'sword', tint: '#c0c8d8' }),
  b({ id: 'w_sword4', cls: 'sword', name: 'Presa do Abismo', g: 'f', lvl: 38, weapon: { min: 44, max: 78, aps: 1.55, crit: 6, range: 1.5 }, icon: 'sword', tint: '#8a6ac0' }),
  b({ id: 'w_mace2', cls: 'mace', name: 'Maça de Guerra', g: 'f', lvl: 14, weapon: { min: 20, max: 33, aps: 1.3, crit: 5, range: 1.5 }, icon: 'mace', tint: '#8a8a94' }),
  b({ id: 'w_mace3', cls: 'mace', name: 'Martelo do Mártir', g: 'm', lvl: 32, weapon: { min: 42, max: 70, aps: 1.3, crit: 5, range: 1.5 }, icon: 'mace', tint: '#c49a4a' }),
  b({ id: 'w_axe2', cls: 'axe2', name: 'Machado do Verdugo', g: 'm', lvl: 18, weapon: { min: 36, max: 68, aps: 1.1, crit: 5, range: 1.7 }, icon: 'axe', tint: '#a0a0a8' }),
  b({ id: 'w_axe3', cls: 'axe2', name: 'Ceifadora Abissal', g: 'f', lvl: 34, weapon: { min: 68, max: 124, aps: 1.12, crit: 5.5, range: 1.7 }, icon: 'axe', tint: '#8a6ac0' }),
  b({ id: 'w_bow3', cls: 'bow', name: 'Arco de Serpe', g: 'm', lvl: 28, weapon: { min: 31, max: 62, aps: 1.2, crit: 7, range: 7.5 }, icon: 'bow', tint: '#4a7a4a' }),
  b({ id: 'w_bow4', cls: 'bow', name: 'Arco do Vazio', g: 'm', lvl: 42, weapon: { min: 50, max: 98, aps: 1.2, crit: 7.5, range: 7.5 }, icon: 'bow', tint: '#8a5ac0' }),
  // Armas mágicas: atacam de longe e o dano cresce com o dano mágico
  b({ id: 'w_staff', cls: 'staff', name: 'Cajado de Freixo Queimado', g: 'm', lvl: 1, weapon: { min: 10, max: 17, aps: 1.0, crit: 6, range: 6.5 }, implicits: [{ stat: 'spell_g', min: 15, max: 20 }], icon: 'staff', tint: '#7a5a40' }),
  b({ id: 'w_staff2', cls: 'staff', name: 'Bordão do Penitente', g: 'm', lvl: 15, weapon: { min: 24, max: 42, aps: 1.0, crit: 6.5, range: 6.5 }, implicits: [{ stat: 'spell_g', min: 22, max: 30 }], icon: 'staff', tint: '#8a8a94' }),
  b({ id: 'w_staff3', cls: 'staff', name: 'Cajado do Coro Mudo', g: 'm', lvl: 28, weapon: { min: 46, max: 78, aps: 1.05, crit: 7, range: 7 }, implicits: [{ stat: 'spell_g', min: 32, max: 42 }], icon: 'staff', tint: '#cfc4a4' }),
  b({ id: 'w_staff4', cls: 'staff', name: 'Haste do Vazio', g: 'f', lvl: 42, weapon: { min: 76, max: 124, aps: 1.05, crit: 7.5, range: 7, bolt: 'void' }, implicits: [{ stat: 'spell_g', min: 44, max: 56 }], icon: 'staff', tint: '#8a5ac0' }),
  b({ id: 'w_wand', cls: 'wand', name: 'Varinha de Osso', g: 'f', lvl: 1, weapon: { min: 6, max: 10, aps: 1.4, crit: 7, range: 6 }, implicits: [{ stat: 'spell_g', min: 8, max: 12 }], icon: 'wand', tint: '#d8cfb8' }),
  b({ id: 'w_wand2', cls: 'wand', name: 'Varinha de Cobre', g: 'f', lvl: 14, weapon: { min: 13, max: 22, aps: 1.45, crit: 7, range: 6 }, implicits: [{ stat: 'spell_g', min: 12, max: 17 }], icon: 'wand', tint: '#b87848' }),
  b({ id: 'w_wand3', cls: 'wand', name: 'Tição Ritual', g: 'm', lvl: 26, weapon: { min: 24, max: 41, aps: 1.45, crit: 7.5, range: 6.5 }, implicits: [{ stat: 'spell_g', min: 18, max: 24 }], icon: 'wand', tint: '#5a4038' }),
  b({ id: 'w_wand4', cls: 'wand', name: 'Ponteiro do Abismo', g: 'm', lvl: 38, weapon: { min: 37, max: 64, aps: 1.5, crit: 8, range: 6.5, bolt: 'void' }, implicits: [{ stat: 'spell_g', min: 25, max: 32 }], icon: 'wand', tint: '#8a6ac0' }),
  b({ id: 'fl_giant', cls: 'flask', name: 'Frasco de Vida Sagrado', g: 'm', lvl: 34, flask: { amount: 750, max: 45, use: 10, dur: 3 }, icon: 'flask', tint: '#ff4a4a' }),
  // Frascos
  b({ id: 'fl_small', cls: 'flask', name: 'Frasco de Vida Pequeno', g: 'm', lvl: 1, flask: { amount: 95, max: 30, use: 10, dur: 2 }, icon: 'flask', tint: '#c02020' }),
  b({ id: 'fl_medium', cls: 'flask', name: 'Frasco de Vida Médio', g: 'm', lvl: 10, flask: { amount: 180, max: 35, use: 10, dur: 2.5 }, icon: 'flask', tint: '#d02a2a' }),
  b({ id: 'fl_large', cls: 'flask', name: 'Frasco de Vida Grande', g: 'm', lvl: 22, flask: { amount: 400, max: 40, use: 10, dur: 3 }, icon: 'flask', tint: '#e03030' }),
  // Orbes (value = preço de referência em ouro; 150 de ouro equivalem a 1 gema)
  b({ id: 'c_frag', cls: 'currency', name: 'Orbe Turvo', lvl: 1, stack: 40, weight: 100, value: 15, desc: 'Transforma um item normal em um item mágico.', icon: 'orb', tint: '#b89a6a' }),
  b({ id: 'c_aug', cls: 'currency', name: 'Orbe de Acréscimo', lvl: 1, stack: 30, weight: 45, value: 30, desc: 'Adiciona um modificador aleatório a um item mágico.', icon: 'orb', tint: '#5a8ae0' }),
  b({ id: 'c_regal', cls: 'currency', name: 'Orbe Régio', lvl: 4, stack: 20, weight: 12, value: 150, desc: 'Transforma um item mágico em raro, adicionando um modificador.', icon: 'orb', tint: '#e8c040' }),
  b({ id: 'c_chaos', cls: 'currency', name: 'Orbe Caótico', lvl: 8, stack: 20, weight: 4, value: 600, desc: 'Remove um modificador aleatório de um item raro e adiciona outro.', icon: 'orb', tint: '#c040d0' }),
  b({ id: 'c_balance', cls: 'currency', name: 'Orbe do Equilíbrio', lvl: 12, stack: 20, weight: 1.2, value: 2250, desc: 'Rerrola os valores dos modificadores de um item mágico ou raro.', icon: 'orb', tint: '#e8f0ff' }),
  b({ id: 'c_exalt', cls: 'currency', name: 'Orbe Exaltado', lvl: 16, stack: 20, weight: 0.3, value: 9000, desc: 'Adiciona um modificador aleatório a um item raro.', icon: 'orb', tint: '#ff8a30' }),
  // Gemas de habilidade (o nome da gema é o nome da habilidade)
  b({ id: 'gem_heavy', cls: 'gem', skill: 'heavy_strike', name: 'Golpe Esmagador', lvl: 1, value: 10, icon: 'gem', tint: '#c84a3a' }),
  b({ id: 'gem_whirl', cls: 'gem', skill: 'whirl', name: 'Redemoinho de Aço', lvl: 3, value: 14, icon: 'gem', tint: '#c84a3a' }),
  b({ id: 'gem_cry', cls: 'gem', skill: 'war_cry', name: 'Brado de Guerra', lvl: 2, value: 12, icon: 'gem', tint: '#c84a3a' }),
  b({ id: 'gem_split', cls: 'gem', skill: 'split_arrow', name: 'Flecha Fendida', lvl: 1, value: 10, icon: 'gem', tint: '#3aa84a' }),
  b({ id: 'gem_fire', cls: 'gem', skill: 'fireball', name: 'Esfera Ígnea', lvl: 1, value: 10, icon: 'gem', tint: '#3a6ad8' }),
  b({ id: 'gem_nova', cls: 'gem', skill: 'frost_nova', name: 'Nova de Geada', lvl: 4, value: 14, icon: 'gem', tint: '#3a6ad8' }),
  b({ id: 'gem_chain', cls: 'gem', skill: 'chain_light', name: 'Corrente de Raios', lvl: 6, value: 16, icon: 'gem', tint: '#3a6ad8' }),
  b({ id: 'gem_rift', cls: 'gem', skill: 'rift', name: 'Fenda Rubra', lvl: 5, value: 16, icon: 'gem', tint: '#c84a3a' }),
  b({ id: 'gem_rain', cls: 'gem', skill: 'arrow_rain', name: 'Chuva de Flechas', lvl: 3, value: 14, icon: 'gem', tint: '#3aa84a' }),
  b({ id: 'gem_trap', cls: 'gem', skill: 'spike_trap', name: 'Armadilha de Espinhos', lvl: 2, value: 12, icon: 'gem', tint: '#3aa84a' }),
  b({ id: 'gem_step', cls: 'gem', skill: 'shadow_step', name: 'Passo de Sombra', lvl: 5, value: 14, icon: 'gem', tint: '#3aa84a' }),
  b({ id: 'gem_veil', cls: 'gem', skill: 'ash_veil', name: 'Véu de Cinzas', lvl: 2, value: 12, icon: 'gem', tint: '#3a6ad8' }),
];

export const BASE_BY_ID = Object.fromEntries(BASES.map((x) => [x.id, x]));
for (const x of BASES) {
  const c = CLASSES[x.cls];
  x.w = x.w || c.w;
  x.h = x.h || c.h;
}

// ---------- Afixos ----------
const T = (lvl, min, max) => ({ lvl, min, max });
const ARMOUR = ['helmet', 'body', 'gloves', 'boots', 'shield', 'focus'];
const JEWEL = ['ring', 'amulet', 'belt'];
const WEAPON = ['sword', 'mace', 'axe2', 'bow', 'staff', 'wand'];

// name: [masculino, feminino] para itens mágicos ("Capuz Vigoroso", "Túnica Vigorosa")
export const AFFIXES = [
  // ----- Prefixos -----
  { id: 'life', kind: 'prefix', stat: 'life', text: '+# à Vida máxima', name: ['Vigoroso', 'Vigorosa'],
    classes: [...ARMOUR, ...JEWEL], tiers: [T(1, 10, 19), T(6, 20, 29), T(12, 30, 39), T(18, 40, 49), T(26, 50, 59), T(34, 60, 69), T(44, 70, 79), T(54, 80, 89)] },
  { id: 'mana', kind: 'prefix', stat: 'mana', text: '+# à Mana máxima', name: ['Arcano', 'Arcana'],
    classes: ['helmet', 'gloves', 'boots', 'focus', ...JEWEL], tiers: [T(1, 10, 14), T(8, 15, 24), T(16, 25, 34), T(25, 35, 44), T(35, 45, 54), T(45, 55, 64)] },
  { id: 'armour_flat', kind: 'prefix', stat: 'armour_flat', local: true, req: 'armour', text: '+# à Armadura', name: ['Reforçado', 'Reforçada'],
    classes: ARMOUR, tiers: [T(1, 8, 15), T(8, 16, 30), T(16, 31, 50), T(25, 51, 80), T(35, 81, 120), T(46, 121, 170)] },
  { id: 'evasion_flat', kind: 'prefix', stat: 'evasion_flat', local: true, req: 'evasion', text: '+# à Avaliação de Evasão', name: ['Ágil', 'Ágil'],
    classes: ARMOUR, tiers: [T(1, 8, 15), T(8, 16, 30), T(16, 31, 50), T(25, 51, 80), T(35, 81, 120), T(46, 121, 170)] },
  { id: 'es_flat', kind: 'prefix', stat: 'es_flat', local: true, req: 'es', text: '+# ao Escudo de Energia máximo', name: ['Cintilante', 'Cintilante'],
    classes: ARMOUR, tiers: [T(1, 5, 9), T(8, 10, 17), T(16, 18, 26), T(25, 27, 38), T(35, 39, 52), T(46, 53, 70)] },
  { id: 'armour_inc', kind: 'prefix', stat: 'armour_inc', local: true, req: 'armour', text: '#% de aumento de Armadura', name: ['Blindado', 'Blindada'],
    classes: ARMOUR, tiers: [T(1, 15, 26), T(8, 27, 42), T(16, 43, 55), T(25, 56, 67), T(35, 68, 79), T(46, 80, 91), T(58, 92, 100)] },
  { id: 'evasion_inc', kind: 'prefix', stat: 'evasion_inc', local: true, req: 'evasion', text: '#% de aumento de Avaliação de Evasão', name: ['Esquivo', 'Esquiva'],
    classes: ARMOUR, tiers: [T(1, 15, 26), T(8, 27, 42), T(16, 43, 55), T(25, 56, 67), T(35, 68, 79), T(46, 80, 91), T(58, 92, 100)] },
  { id: 'es_inc', kind: 'prefix', stat: 'es_inc', local: true, req: 'es', text: '#% de aumento de Escudo de Energia', name: ['Radiante', 'Radiante'],
    classes: ARMOUR, tiers: [T(1, 15, 26), T(8, 27, 42), T(16, 43, 55), T(25, 56, 67), T(35, 68, 79), T(46, 80, 91), T(58, 92, 100)] },
  { id: 'phys_flat', kind: 'prefix', stat: 'phys_flat', local: true, text: 'Adiciona # a # de Dano Físico', name: ['Afiado', 'Afiada'],
    classes: WEAPON, tiers: [T(1, [1, 2], [3, 4]), T(8, [3, 5], [6, 9]), T(16, [6, 8], [10, 14]), T(25, [9, 12], [15, 21]), T(35, [13, 17], [22, 29]), T(46, [18, 24], [30, 40])] },
  { id: 'phys_inc', kind: 'prefix', stat: 'phys_inc', local: true, text: '#% de aumento de Dano Físico', name: ['Cruel', 'Cruel'],
    classes: WEAPON, tiers: [T(1, 15, 34), T(8, 35, 54), T(16, 55, 74), T(25, 75, 99), T(35, 100, 124), T(46, 125, 149), T(58, 150, 169)] },
  { id: 'fire_flat', kind: 'prefix', stat: 'fire_flat', local: true, text: 'Adiciona # a # de Dano de Fogo', name: ['Ardente', 'Ardente'],
    classes: WEAPON, tiers: [T(1, [1, 2], [3, 5]), T(10, [4, 6], [8, 11]), T(20, [8, 12], [15, 20]), T(32, [14, 19], [24, 32]), T(45, [22, 30], [36, 48])] },
  { id: 'cold_flat', kind: 'prefix', stat: 'cold_flat', local: true, text: 'Adiciona # a # de Dano de Gelo', name: ['Gélido', 'Gélida'],
    classes: WEAPON, tiers: [T(1, [1, 2], [3, 4]), T(10, [3, 5], [7, 10]), T(20, [7, 10], [13, 18]), T(32, [12, 16], [21, 28]), T(45, [19, 26], [32, 43])] },
  { id: 'light_flat', kind: 'prefix', stat: 'light_flat', local: true, text: 'Adiciona # a # de Dano de Raio', name: ['Faiscante', 'Faiscante'],
    classes: WEAPON, tiers: [T(1, [1, 1], [4, 6]), T(10, [1, 2], [11, 15]), T(20, [1, 3], [22, 29]), T(32, [2, 4], [36, 46]), T(45, [3, 6], [52, 66])] },
  { id: 'attack_phys', kind: 'prefix', stat: 'attack_phys', text: 'Adiciona # a # de Dano Físico a Ataques', name: ['Brutal', 'Brutal'],
    classes: ['ring', 'amulet', 'gloves'], tiers: [T(1, [1, 1], [2, 3]), T(10, [2, 3], [4, 6]), T(20, [3, 5], [7, 9]), T(32, [5, 7], [10, 13]), T(45, [7, 9], [14, 17])] },
  { id: 'acc', kind: 'prefix', stat: 'acc', text: '+# à Precisão', name: ['Preciso', 'Precisa'],
    classes: ['helmet', 'gloves', 'ring', 'amulet', ...WEAPON], tiers: [T(1, 11, 30), T(8, 31, 60), T(16, 61, 100), T(25, 101, 150), T(35, 151, 200), T(46, 201, 260)] },

  { id: 'spell_g', kind: 'prefix', stat: 'spell_g', text: '#% de aumento de Dano Mágico', name: ['Ritual', 'Ritual'],
    classes: ['staff', 'wand', 'focus'], tiers: [T(1, 8, 14), T(8, 15, 22), T(16, 23, 31), T(25, 32, 41), T(35, 42, 52), T(46, 53, 65)] },

  // ----- Sufixos -----
  { id: 'str', kind: 'suffix', stat: 'str', text: '+# à Força', name: ['do Urso', 'do Urso'],
    classes: [...ARMOUR, ...JEWEL, ...WEAPON], tiers: [T(1, 5, 8), T(8, 9, 12), T(16, 13, 17), T(25, 18, 22), T(35, 23, 27), T(46, 28, 32), T(58, 33, 37)] },
  { id: 'dex', kind: 'suffix', stat: 'dex', text: '+# à Destreza', name: ['da Raposa', 'da Raposa'],
    classes: [...ARMOUR, ...JEWEL, ...WEAPON], tiers: [T(1, 5, 8), T(8, 9, 12), T(16, 13, 17), T(25, 18, 22), T(35, 23, 27), T(46, 28, 32), T(58, 33, 37)] },
  { id: 'int', kind: 'suffix', stat: 'int', text: '+# à Inteligência', name: ['da Coruja', 'da Coruja'],
    classes: [...ARMOUR, ...JEWEL, ...WEAPON], tiers: [T(1, 5, 8), T(8, 9, 12), T(16, 13, 17), T(25, 18, 22), T(35, 23, 27), T(46, 28, 32), T(58, 33, 37)] },
  { id: 'res_fire', kind: 'suffix', stat: 'res_fire', text: '+#% de Resistência a Fogo', name: ['da Salamandra', 'da Salamandra'],
    classes: [...ARMOUR, ...JEWEL], tiers: [T(1, 6, 11), T(8, 12, 17), T(16, 18, 23), T(25, 24, 29), T(35, 30, 35), T(46, 36, 41)] },
  { id: 'res_cold', kind: 'suffix', stat: 'res_cold', text: '+#% de Resistência a Gelo', name: ['do Inverno', 'do Inverno'],
    classes: [...ARMOUR, ...JEWEL], tiers: [T(1, 6, 11), T(8, 12, 17), T(16, 18, 23), T(25, 24, 29), T(35, 30, 35), T(46, 36, 41)] },
  { id: 'res_light', kind: 'suffix', stat: 'res_light', text: '+#% de Resistência a Raio', name: ['da Tempestade', 'da Tempestade'],
    classes: [...ARMOUR, ...JEWEL], tiers: [T(1, 6, 11), T(8, 12, 17), T(16, 18, 23), T(25, 24, 29), T(35, 30, 35), T(46, 36, 41)] },
  { id: 'res_chaos', kind: 'suffix', stat: 'res_chaos', text: '+#% de Resistência a Caos', name: ['do Abismo', 'do Abismo'],
    classes: [...ARMOUR, ...JEWEL], tiers: [T(10, 5, 10), T(25, 11, 15), T(40, 16, 20)] },
  { id: 'aps_local', kind: 'suffix', stat: 'aps_local', local: true, text: '#% de aumento de Velocidade de Ataque', name: ['da Pressa', 'da Pressa'],
    classes: WEAPON, tiers: [T(1, 5, 7), T(11, 8, 10), T(22, 11, 13), T(33, 14, 16), T(46, 17, 19)] },
  { id: 'aps', kind: 'suffix', stat: 'aps', text: '#% de aumento de Velocidade de Ataque', name: ['da Pressa', 'da Pressa'],
    classes: ['gloves', 'ring'], tiers: [T(1, 5, 7), T(20, 8, 10), T(40, 11, 13)] },
  { id: 'crit_local', kind: 'suffix', stat: 'crit_local', local: true, text: '#% de aumento de Chance de Acerto Crítico', name: ['da Ruína', 'da Ruína'],
    classes: WEAPON, tiers: [T(1, 10, 14), T(12, 15, 19), T(24, 20, 24), T(36, 25, 29), T(48, 30, 34)] },
  { id: 'crit', kind: 'suffix', stat: 'crit', text: '#% de aumento de Chance de Acerto Crítico Global', name: ['da Ruína', 'da Ruína'],
    classes: ['amulet', 'ring', 'helmet'], tiers: [T(1, 10, 14), T(12, 15, 19), T(24, 20, 24), T(36, 25, 29), T(48, 30, 34)] },
  { id: 'crit_multi', kind: 'suffix', stat: 'crit_multi', text: '+#% ao Multiplicador de Dano Crítico', name: ['do Carrasco', 'do Carrasco'],
    classes: ['amulet', 'gloves', ...WEAPON], tiers: [T(8, 10, 14), T(20, 15, 19), T(32, 20, 24), T(46, 25, 29)] },
  { id: 'ms', kind: 'suffix', stat: 'ms', text: '#% de aumento de Velocidade de Movimento', name: ['do Viajante', 'do Viajante'],
    classes: ['boots'], tiers: [T(1, 10, 14), T(15, 15, 19), T(30, 20, 24), T(45, 25, 30)] },
  { id: 'regen', kind: 'suffix', stat: 'regen', text: 'Regenera # de Vida por segundo', name: ['da Renovação', 'da Renovação'],
    classes: [...ARMOUR, ...JEWEL], tiers: [T(1, 1, 3), T(10, 4, 7), T(20, 8, 12), T(32, 13, 18), T(45, 19, 26)] },
  { id: 'rarity', kind: 'suffix', stat: 'rarity', text: '#% de aumento de Raridade de Itens Encontrados', name: ['do Saqueador', 'do Saqueador'],
    classes: ['helmet', 'boots', 'gloves', 'ring', 'amulet'], tiers: [T(1, 6, 10), T(15, 11, 14), T(30, 15, 18), T(45, 19, 22)] },
  { id: 'life_on_kill', kind: 'suffix', stat: 'life_on_kill', text: 'Ganha # de Vida por Inimigo Morto', name: ['do Abutre', 'do Abutre'],
    classes: ['ring', 'gloves', ...WEAPON], tiers: [T(1, 2, 4), T(12, 5, 8), T(25, 9, 13), T(40, 14, 20)] },
];
export const AFFIX_BY_ID = Object.fromEntries(AFFIXES.map((a) => [a.id, a]));

// Texto de estatísticas usadas em implícitos/únicos (sem tier)
export const STAT_TEXT = {
  life: '+# à Vida máxima',
  mana: '+# à Mana máxima',
  str: '+# à Força',
  dex: '+# à Destreza',
  int: '+# à Inteligência',
  res_fire: '+#% de Resistência a Fogo',
  res_cold: '+#% de Resistência a Gelo',
  res_light: '+#% de Resistência a Raio',
  res_chaos: '+#% de Resistência a Caos',
  attack_phys: 'Adiciona # a # de Dano Físico a Ataques',
  light_radius: '#% de aumento do Raio de Luz',
  rarity: '#% de aumento de Raridade de Itens Encontrados',
  ms: '#% de aumento de Velocidade de Movimento',
  life_on_kill: 'Ganha # de Vida por Inimigo Morto',
  crit: '#% de aumento de Chance de Acerto Crítico Global',
  aps: '#% de aumento de Velocidade de Ataque',
  regen: 'Regenera # de Vida por segundo',
  acc: '+# à Precisão',
  spell_g: '#% de aumento de Dano Mágico',
  res_all: '+#% a todas as Resistências Elementais',
};
for (const a of AFFIXES) if (!STAT_TEXT[a.stat]) STAT_TEXT[a.stat] = a.text;

// Nomes para "total" (linha cinza que soma fontes iguais)
export const STAT_LABEL = {
  life: 'Vida máxima', mana: 'Mana máxima', str: 'Força', dex: 'Destreza', int: 'Inteligência',
  res_fire: 'Resistência a Fogo', res_cold: 'Resistência a Gelo', res_light: 'Resistência a Raio', res_chaos: 'Resistência a Caos',
};

// ---------- Únicos ----------
export const UNIQUES = [
  { id: 'u_sun', base: 'h_hood', name: 'Vigília do Último Sol', lvl: 1,
    mods: [
      { stat: 'evasion_flat', min: 30, max: 45, local: true },
      { stat: 'evasion_inc', min: 40, max: 60, local: true },
      { stat: 'int', min: 10, max: 15 },
      { stat: 'res_fire', min: 15, max: 25 },
      { stat: 'light_radius', min: 25, max: 30 },
    ],
    flavour: 'O sol morreu há séculos.\nAlguém esqueceu de avisar a vela.' },
  { id: 'u_hunger', base: 'w_sword', name: 'Mordida da Fome', lvl: 1,
    mods: [
      { stat: 'phys_flat', min: [2, 3], max: [5, 7], local: true },
      { stat: 'phys_inc', min: 60, max: 90, local: true },
      { stat: 'aps_local', min: 8, max: 12, local: true },
      { stat: 'life_on_kill', min: 8, max: 12 },
    ],
    flavour: 'Ela nunca está satisfeita.\nVocê também não.' },
  { id: 'u_ash', base: 'r_iron', name: 'Elo de Cinzas', lvl: 1,
    mods: [
      { stat: 'life', min: 25, max: 35 },
      { stat: 'res_fire', min: 10, max: 14 },
      { stat: 'res_cold', min: 10, max: 14 },
      { stat: 'res_light', min: 10, max: 14 },
      { stat: 'rarity', min: 15, max: 25 },
    ],
    flavour: 'Tudo o que queima\nvira a mesma cinza.' },
  { id: 'u_march', base: 'f_worn', name: 'Marcha dos Esquecidos', lvl: 5,
    mods: [
      { stat: 'evasion_inc', min: 50, max: 80, local: true },
      { stat: 'ms', min: 25, max: 30 },
      { stat: 'dex', min: 15, max: 25 },
      { stat: 'res_chaos', min: 13, max: 19 },
    ],
    flavour: 'Os mortos não descansam.\nEles caminham.' },
  { id: 'u_wail', base: 'w_bow', name: 'Lamento da Corda Partida', lvl: 8,
    mods: [
      { stat: 'cold_flat', min: [5, 8], max: [12, 18], local: true },
      { stat: 'phys_inc', min: 50, max: 70, local: true },
      { stat: 'crit_local', min: 25, max: 35, local: true },
      { stat: 'acc', min: 60, max: 100 },
    ],
    flavour: 'Cada flecha leva um nome.\nNenhuma volta.' },
  { id: 'u_martyr', base: 'b_war', name: 'Pele do Mártir', lvl: 16,
    mods: [
      { stat: 'armour_inc', min: 80, max: 110, local: true },
      { stat: 'life', min: 60, max: 80 },
      { stat: 'regen', min: 10, max: 15 },
      { stat: 'res_fire', min: 20, max: 30 },
    ],
    flavour: 'Ele pediu para sentir tudo.\nFoi atendido.' },
  { id: 'u_storm', base: 'w_gladius', name: 'Língua do Trovão', lvl: 14,
    mods: [
      { stat: 'light_flat', min: [1, 4], max: [38, 52], local: true },
      { stat: 'aps_local', min: 15, max: 20, local: true },
      { stat: 'crit_local', min: 30, max: 40, local: true },
      { stat: 'res_light', min: 20, max: 30 },
    ],
    flavour: 'Primeiro o clarão.\nDepois, ninguém para ouvir.' },
  { id: 'u_void', base: 'a_lapis', name: 'Olho que Não Pisca', lvl: 20,
    mods: [
      { stat: 'int', min: 25, max: 35 },
      { stat: 'spell_g', min: 25, max: 40 },
      { stat: 'crit', min: 30, max: 40 },
      { stat: 'res_chaos', min: 13, max: 19 },
    ],
    flavour: 'Olhe o bastante para o abismo\ne ele aprende o seu nome.' },
  { id: 'u_butcher', base: 'w_axe2', name: 'Açougue de Vorhul', lvl: 20,
    mods: [
      { stat: 'phys_inc', min: 110, max: 150, local: true },
      { stat: 'phys_flat', min: [8, 12], max: [18, 26], local: true },
      { stat: 'life_on_kill', min: 15, max: 25 },
      { stat: 'ms', min: -10, max: -5 },
    ],
    flavour: 'Corte primeiro.\nPergunte ao que sobrar.' },
  { id: 'u_greed', base: 'belt_heavy', name: 'Cinto do Avarento', lvl: 12,
    mods: [
      { stat: 'rarity', min: 25, max: 40 },
      { stat: 'life', min: 30, max: 45 },
      { stat: 'res_all', min: 8, max: 12 },
    ],
    flavour: 'Sempre cabe\nmais uma moeda.' },
  { id: 'u_bell', base: 'w_mace2', name: 'Sino dos Enterrados', lvl: 14,
    mods: [
      { stat: 'phys_inc', min: 80, max: 110, local: true },
      { stat: 'fire_flat', min: [5, 8], max: [12, 18], local: true },
      { stat: 'str', min: 15, max: 25 },
      { stat: 'life', min: 30, max: 45 },
    ],
    flavour: 'Toca sozinho quando\nalguém lá embaixo acorda.' },
  { id: 'u_pack', base: 'w_bow', name: 'Olho da Matilha', lvl: 6,
    mods: [
      { stat: 'phys_inc', min: 55, max: 75, local: true },
      { stat: 'aps_local', min: 12, max: 18, local: true },
      { stat: 'dex', min: 12, max: 20 },
      { stat: 'crit_multi', min: 15, max: 25 },
    ],
    flavour: 'Ele não mira.\nEle escolhe.' },
  { id: 'u_wick', base: 'w_staff', name: 'Pavio do Fim', lvl: 6,
    mods: [
      { stat: 'fire_flat', min: [4, 6], max: [10, 14], local: true },
      { stat: 'spell_g', min: 30, max: 45 },
      { stat: 'mana', min: 25, max: 40 },
      { stat: 'res_fire', min: 15, max: 25 },
    ],
    flavour: 'Quando apagar,\nacaba para todos.' },
];
export const UNIQUE_BY_ID = Object.fromEntries(UNIQUES.map((u) => [u.id, u]));

// Palavras para nomes de itens raros
export const RARE_WORDS = [
  'Agouro', 'Brasa', 'Corvo', 'Desespero', 'Eclipse', 'Fome', 'Mácula', 'Pesadelo', 'Ruína', 'Sangue',
  'Sombra', 'Tormenta', 'Víbora', 'Cinza', 'Abismo', 'Lamento', 'Presságio', 'Gangrena', 'Luto', 'Vazio',
  'Espinho', 'Carniça', 'Penumbra', 'Calafrio', 'Rancor', 'Ferrugem', 'Ossada', 'Febre', 'Vigília', 'Martírio',
];
export const RARE_NOUNS = {
  helmet: ['Coroa', 'Capuz', 'Visagem', 'Semblante', 'Elmo', 'Máscara'],
  body: ['Manto', 'Casca', 'Couraça', 'Pele', 'Abrigo', 'Mortalha'],
  gloves: ['Garra', 'Toque', 'Punho', 'Aperto', 'Mão'],
  boots: ['Passo', 'Trilha', 'Marcha', 'Pegada', 'Caminho'],
  belt: ['Laço', 'Cinta', 'Elo', 'Correia', 'Nó'],
  amulet: ['Talismã', 'Pingente', 'Olho', 'Coração', 'Relicário'],
  ring: ['Círculo', 'Aro', 'Volta', 'Selo', 'Espiral'],
  sword: ['Fenda', 'Presa', 'Lâmina', 'Mordida', 'Dente'],
  mace: ['Martelo', 'Clamor', 'Juízo', 'Estrondo'],
  axe2: ['Ceifa', 'Talho', 'Racha', 'Machadada'],
  bow: ['Arco', 'Corda', 'Canto', 'Asa', 'Suspiro'],
  staff: ['Cajado', 'Bordão', 'Vigia', 'Coluna', 'Tocha'],
  wand: ['Varinha', 'Agulha', 'Dedo', 'Tição', 'Lasca'],
  shield: ['Bastião', 'Muralha', 'Égide', 'Portão'],
  focus: ['Prisma', 'Vela', 'Lume', 'Olhar'],
};
