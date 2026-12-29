(() => {
  'use strict';

  /* ================================================================
   * 1. FACTIONS, WEAPONS, ORBITS DATA
   * ================================================================ */
  const FACTIONS = {
    cn: {
      id: 'cn', nation: 'cn', isTitan: false, short: '中', code: 'CN',
      agency: 'CNSA · ORBITAL COMBAT CORE', hullCode: 'CN-TG5',
      name: '中国 · 天宫-V', shipTitle: '天宫-V 武装核心站', callsign: 'TIANGONG',
      color: '#e05248', stripeRGB: [0.76, 0.10, 0.08], goldRGB: [1.0, 0.62, 0.14],
      hullRGB: [0.78, 0.80, 0.83], shadeRGB: [0.46, 0.50, 0.56],
      solarRGB: [0.025, 0.16, 0.54], solarBusRGB: [0.90, 0.62, 0.20],
      role: '基于多舱段“T”字核心构型的均衡型武装空间站，搭载双轴柔性太阳翼、液氨散热翼与电磁导轨主炮。',
      specialName: '穿甲协同',
      specialDesc: '<strong>[Q] 量子中继·穿甲协同：</strong>瞬间齐射 4 发高初速钨芯电磁穿甲弹（无视半数以上装甲，低热耗）。',
      hp: 1560, armor: 0.16, thrust: 340, strafe: 265, turnRate: 0.88, turretRate: 2.85, maxSpeed: 285,
      heatCap: 100, coolRate: 22, ciwsRate: 1.0,
      defaultPrimary: 'railgun', defaultMissile: 'hj_twin', defaultUtil: 'radiator',
      stats: { hull: 78, fire: 76, mob: 78, therm: 86 }
    },
    us: {
      id: 'us', nation: 'us', isTitan: false, short: '美', code: 'US',
      agency: 'USSF / NASA · INTEGRATED TRUSS', hullCode: 'US-ISS9',
      name: '美国 · 自由-IX', shipTitle: '自由-IX 桁架巡洋站', callsign: 'LIBERTY',
      color: '#4d94f0', stripeRGB: [0.10, 0.30, 0.70], goldRGB: [1.0, 0.60, 0.14],
      hullRGB: [0.80, 0.82, 0.85], shadeRGB: [0.46, 0.50, 0.57],
      solarRGB: [0.38, 0.17, 0.03], solarBusRGB: [0.94, 0.64, 0.20],
      role: '标志性长横梁一体化桁架与 8 片巨型铜金太阳翼，以强大供电支撑速射电磁炮与蜂群微导覆盖火力。',
      specialName: '微星护航',
      specialDesc: '<strong>[Q] CubeSat 护航蜂群：</strong>释放 2 架武装立方星微无人机环绕护航 12 秒，自动点射敌舰并拦截导弹。',
      hp: 1480, armor: 0.13, thrust: 325, strafe: 250, turnRate: 0.78, turretRate: 2.75, maxSpeed: 278,
      heatCap: 108, coolRate: 19, ciwsRate: 1.15,
      defaultPrimary: 'autocannon', defaultMissile: 'swarm4', defaultUtil: 'capacitor',
      stats: { hull: 72, fire: 80, mob: 74, therm: 74 }
    },
    ru: {
      id: 'ru', nation: 'ru', isTitan: false, short: '俄', code: 'RU',
      agency: 'ROSCOSMOS · BASTION MODULE', hullCode: 'RU-ZV8',
      name: '俄罗斯 · 星辰-M', shipTitle: '星辰-M 轨道堡垒', callsign: 'ZVEZDA',
      color: '#d9943d', stripeRGB: [0.76, 0.32, 0.08], goldRGB: [0.92, 0.54, 0.18],
      hullRGB: [0.68, 0.70, 0.65], shadeRGB: [0.36, 0.39, 0.35],
      solarRGB: [0.03, 0.14, 0.42], solarBusRGB: [0.76, 0.78, 0.82],
      role: '继承礼炮/星辰阶梯柱形舱体与球形对接节点，防御稳健但机动偏慢，擅长中远程重炮消耗。',
      specialName: '反应护盾',
      specialDesc: '<strong>[Q] 电磁惠普尔屏障：</strong>激活 3 秒强化电磁偏转场（减伤 40%），并释放短距震荡波清除近距导弹。',
      hp: 1680, armor: 0.20, thrust: 272, strafe: 190, turnRate: 0.62, turretRate: 2.35, maxSpeed: 230,
      heatCap: 98, coolRate: 17, ciwsRate: 0.9,
      defaultPrimary: 'heavy_cannon', defaultMissile: 'torpedo', defaultUtil: 'armor',
      stats: { hull: 84, fire: 74, mob: 52, therm: 66 }
    },
    eu: {
      id: 'eu', nation: 'eu', isTitan: false, short: '欧', code: 'EU',
      agency: 'ESA · COLUMBUS PRECISION RIG', hullCode: 'EU-CLX',
      name: '欧洲 · 哥伦布-X', shipTitle: '哥伦布-X 精密实验舰', callsign: 'COLUMBUS',
      color: '#3aa9c9', stripeRGB: [0.08, 0.34, 0.68], goldRGB: [0.88, 0.78, 0.54],
      hullRGB: [0.78, 0.81, 0.86], shadeRGB: [0.44, 0.49, 0.57],
      solarRGB: [0.025, 0.17, 0.50], solarBusRGB: [0.72, 0.84, 0.96],
      role: '拉丝铝双舱并行对称构型配大型六边形液氨散热翼与机械臂，高机动游击，擅长连续光纤激光切割。',
      specialName: '聚能横扫',
      specialDesc: '<strong>[Q] 阿里安聚能激光脉冲：</strong>发射宽束高能激光瞬间扫射前方扇区，融化敌方装甲并汽化来袭弹药。',
      hp: 1420, armor: 0.11, thrust: 385, strafe: 315, turnRate: 1.06, turretRate: 3.15, maxSpeed: 318,
      heatCap: 122, coolRate: 26, ciwsRate: 1.25,
      defaultPrimary: 'laser', defaultMissile: 'darts2', defaultUtil: 'ciws',
      stats: { hull: 68, fire: 74, mob: 94, therm: 95 }
    },
    cn_titan: {
      id: 'cn_titan', nation: 'cn', isTitan: true, short: '中', code: 'CN',
      agency: 'CNSA · TORUS RING CITADEL TITAN', hullCode: 'CN-KL1',
      name: '中国 · 昆仑-T', shipTitle: '昆仑-T 环形轨道城', callsign: 'KUNLUN',
      color: '#e86152', stripeRGB: [0.78, 0.11, 0.09], goldRGB: [1.0, 0.68, 0.18],
      hullRGB: [0.79, 0.81, 0.84], shadeRGB: [0.44, 0.48, 0.54],
      solarRGB: [0.02, 0.15, 0.56], solarBusRGB: [0.94, 0.66, 0.22],
      role: '双同心加压环形轨道城：外径 108m 离心巨环配 8 辐条支撑中央指挥高塔、舰首双主炮突击舷与六联弧形尾喷群。',
      specialName: '重炮齐鸣',
      specialDesc: '<strong>[Q] 昆仑·穿甲齐鸣：</strong>从双主炮塔同步齐射 6 发重型钨芯穿甲弹（高穿甲、低散布），压制敌方泰坦。',
      hp: 3450, armor: 0.22, thrust: 248, strafe: 185, turnRate: 0.44, turretRate: 2.10, maxSpeed: 205,
      heatCap: 148, coolRate: 28, ciwsRate: 1.35, radius: 76, specialMaxCd: 13,
      defaultPrimary: 'gauss_twin', defaultSecondary: 'sec_pulse',
      defaultMissile: 'cruise_salvo', defaultMissile2: 'hj_twin',
      defaultUtil: 'reactor', defaultUtil2: 'radiator',
      stats: { hull: 94, fire: 95, mob: 48, therm: 90 }
    },
    us_titan: {
      id: 'us_titan', nation: 'us', isTitan: true, short: '美', code: 'US',
      agency: 'USSF / NASA · TWIN-KEEL SUPERCARRIER', hullCode: 'US-ZS1',
      name: '美国 · 宙斯-T', shipTitle: '宙斯-T 双体航母坞', callsign: 'ZEUS',
      color: '#5aa0f8', stripeRGB: [0.10, 0.30, 0.72], goldRGB: [1.0, 0.64, 0.16],
      hullRGB: [0.81, 0.83, 0.86], shadeRGB: [0.45, 0.49, 0.56],
      solarRGB: [0.40, 0.18, 0.03], solarBusRGB: [0.95, 0.66, 0.22],
      role: '双体镂空飞行甲板星际航母：长达 152m 的双龙骨开放式弹射峡谷、非对称右舷舰岛塔台与八翼铜金巨帆阵列。',
      specialName: '蜂群母舰',
      specialDesc: '<strong>[Q] 宙斯·护航蜂群：</strong>释放 4 架武装立方星无人机护航 14 秒，构成立体火力网并自动拦截导弹。',
      hp: 3250, armor: 0.19, thrust: 242, strafe: 178, turnRate: 0.40, turretRate: 2.00, maxSpeed: 200,
      heatCap: 162, coolRate: 26, ciwsRate: 1.50, radius: 78, specialMaxCd: 17,
      defaultPrimary: 'gauss_twin', defaultSecondary: 'sec_flak',
      defaultMissile: 'cluster_pod', defaultMissile2: 'swarm4',
      defaultUtil: 'capacitor', defaultUtil2: 'fcs_array',
      stats: { hull: 90, fire: 98, mob: 44, therm: 86 }
    },
    ru_titan: {
      id: 'ru_titan', nation: 'ru', isTitan: true, short: '俄', code: 'RU',
      agency: 'ROSCOSMOS · CRUCIFORM NUCLEAR CITADEL', hullCode: 'RU-TS1',
      name: '俄罗斯 · 沙皇-T', shipTitle: '沙皇-T 十字核要塞', callsign: 'TSAR',
      color: '#e09b42', stripeRGB: [0.76, 0.32, 0.08], goldRGB: [0.94, 0.58, 0.20],
      hullRGB: [0.68, 0.70, 0.65], shadeRGB: [0.34, 0.37, 0.33],
      solarRGB: [0.03, 0.14, 0.44], solarBusRGB: [0.78, 0.80, 0.84],
      role: '重型十字阶梯金字塔核动力要塞：背负式双层主炮塔、宽体楔形装甲翼与六联金球液氢罐笼，厚重压迫感极强。',
      specialName: '堡垒屏障',
      specialDesc: '<strong>[Q] 沙皇·电磁屏障：</strong>开启 3.5 秒强化偏转场（减伤 40%）并清除 240m 内所有来袭导弹。',
      hp: 3750, armor: 0.25, thrust: 210, strafe: 142, turnRate: 0.34, turretRate: 1.75, maxSpeed: 175,
      heatCap: 142, coolRate: 23, ciwsRate: 1.15, radius: 78, specialMaxCd: 22,
      defaultPrimary: 'heavy_cannon', defaultSecondary: 'sec_rail',
      defaultMissile: 'torpedo', defaultMissile2: 'cluster_pod',
      defaultUtil: 'armor', defaultUtil2: 'reactor',
      stats: { hull: 98, fire: 91, mob: 34, therm: 78 }
    },
    eu_titan: {
      id: 'eu_titan', nation: 'eu', isTitan: true, short: '欧', code: 'EU',
      agency: 'ESA · MANTA-DELTA SCIENCE DREADNOUGHT', hullCode: 'EU-AT1',
      name: '欧洲 · 雅典娜-T', shipTitle: '雅典娜-T 蝠翼三叉戟', callsign: 'ATHENA',
      color: '#46bddb', stripeRGB: [0.08, 0.35, 0.70], goldRGB: [0.90, 0.80, 0.56],
      hullRGB: [0.79, 0.82, 0.87], shadeRGB: [0.43, 0.48, 0.56],
      solarRGB: [0.025, 0.17, 0.52], solarBusRGB: [0.74, 0.86, 0.98],
      role: '长 172m 的流线后掠蝠翼三叉戟巨舰：拉丝铝菱形主翼、双外置针式动力吊舱与前卫双机械臂，机动与散热最佳。',
      specialName: '双联聚能',
      specialDesc: '<strong>[Q] 雅典娜·双束聚能：</strong>双侧背桥同时发射平行高能粒子宽束，融化目标装甲并汽化前方弹幕。',
      hp: 3150, armor: 0.17, thrust: 282, strafe: 220, turnRate: 0.52, turretRate: 2.35, maxSpeed: 232,
      heatCap: 174, coolRate: 34, ciwsRate: 1.60, radius: 76, specialMaxCd: 14,
      defaultPrimary: 'plasma_beam', defaultSecondary: 'sec_emp',
      defaultMissile: 'darts2', defaultMissile2: 'cruise_salvo',
      defaultUtil: 'fcs_array', defaultUtil2: 'ciws',
      stats: { hull: 86, fire: 93, mob: 62, therm: 98 }
    }
  };

  const PRIMARY_WEAPONS = {
    railgun: { id: 'railgun', name: '双联电磁轨道炮', desc: '高初速 · 穿甲均衡', cooldown: 0.42, heat: 9.5, damage: 60, speed: 2450, armorPen: 0.40, recoil: 26, spread: 0.004, salvo: 2 },
    autocannon: { id: 'autocannon', name: '三联速射电磁炮', desc: '高射速 · 火力压制', cooldown: 0.15, heat: 4.1, damage: 24, speed: 2050, armorPen: 0.15, recoil: 11, spread: 0.022, salvo: 1 },
    heavy_cannon: { id: 'heavy_cannon', name: '重型无后坐加农', desc: '高单发 · 击退强', cooldown: 0.94, heat: 16.5, damage: 102, speed: 1850, armorPen: 0.46, recoil: 95, spread: 0.005, salvo: 1 },
    laser: { id: 'laser', name: '光纤连续激光', desc: '瞬间命中 · 易积热', cooldown: 0.05, heat: 2.1, dps: 96, range: 980, armorPen: 0.25 },
    gauss_twin: { id: 'gauss_twin', name: '重型双联高斯炮', desc: '极速穿甲 · 泰坦重炮', cooldown: 0.62, heat: 12.8, damage: 116, speed: 2820, armorPen: 0.54, recoil: 46, spread: 0.0024, salvo: 2 },
    plasma_beam: { id: 'plasma_beam', name: '高能重粒子光矛', desc: '远程持续 · 强融甲', cooldown: 0.05, heat: 2.85, dps: 146, range: 1180, armorPen: 0.38 }
  };

  const SECONDARY_WEAPONS = {
    sec_flak: { id: 'sec_flak', name: '近程破片副炮', desc: '自动防空 · 破片面伤', cooldown: 0.48, heat: 2.0, damage: 24, speed: 1780, range: 780, armorPen: 0.14, spread: 0.045, flakRadius: 72 },
    sec_pulse: { id: 'sec_pulse', name: '脉冲激光副炮', desc: '瞬间点射 · 精准稳定', cooldown: 0.34, heat: 2.4, damage: 26, range: 860, armorPen: 0.28 },
    sec_rail: { id: 'sec_rail', name: '轻型导轨副炮', desc: '远程穿甲 · 补充输出', cooldown: 0.58, heat: 3.1, damage: 42, speed: 2380, range: 990, armorPen: 0.42, spread: 0.008 },
    sec_emp: { id: 'sec_emp', name: 'EMP 干扰脉冲', desc: '抑制散热 · 削弱护盾', cooldown: 1.05, heat: 4.2, damage: 26, speed: 1920, range: 890, armorPen: 0.35, emp: 3.0 }
  };

  const MISSILES = {
    hj_twin: { id: 'hj_twin', short: '高超导弹', name: '高超反舰导弹 ×2', desc: '机动强 · 伤害均衡', cooldown: 5.5, count: 2, damage: 82, speed: 620, turn: 3.4, hp: 26, life: 9.8, blast: 58, heat: 8 },
    swarm4: { id: 'swarm4', short: '蜂群微导', name: '蜂群微导 ×4', desc: '数量多 · 难全拦截', cooldown: 6.2, count: 4, damage: 44, speed: 560, turn: 3.9, hp: 15, life: 9.2, blast: 38, heat: 10 },
    torpedo: { id: 'torpedo', short: '重型鱼雷', name: '重型反站鱼雷 ×1', desc: '高爆毁伤 · 冲击大', cooldown: 7.8, count: 1, damage: 180, speed: 440, turn: 2.0, hp: 52, life: 12.2, blast: 92, heat: 11 },
    darts2: { id: 'darts2', short: '动能飞镖', name: '动能制导飞镖 ×2', desc: '超高速 · 难被规避', cooldown: 4.8, count: 2, damage: 66, speed: 880, turn: 2.8, hp: 20, life: 7.5, blast: 32, heat: 6 },
    cruise_salvo: { id: 'cruise_salvo', short: '巡航导弹', name: '远程巡航导弹 ×3', desc: '射程远 · 齐射爆发', cooldown: 7.2, count: 3, damage: 94, speed: 560, turn: 3.2, hp: 32, life: 11.8, blast: 66, heat: 11 },
    cluster_pod: { id: 'cluster_pod', short: '集束弹', name: '集束子母弹 ×2', desc: '爆裂分裂 · 范围覆盖', cooldown: 8.2, count: 2, damage: 80, speed: 500, turn: 2.8, hp: 36, life: 10.6, blast: 82, heat: 12, cluster: true }
  };

  const UTILITIES = {
    armor: { id: 'armor', name: '惠普尔附加装甲', desc: '结构 +18% · 护甲+', hpMult: 1.18, armorAdd: 0.06, coolMult: 1.0, heatCapMult: 1.0, ciwsMult: 1.0, speedMult: 0.94, turretMult: 1.0, fcsMult: 1.0 },
    radiator: { id: 'radiator', name: '拓展液氨散热翼', desc: '散热速度 +38%', hpMult: 1.0, armorAdd: 0, coolMult: 1.38, heatCapMult: 1.08, ciwsMult: 1.0, speedMult: 0.99, turretMult: 1.0, fcsMult: 1.0 },
    capacitor: { id: 'capacitor', name: '扩容蓄能电容组', desc: '热容 +32% · 齐射强', hpMult: 1.0, armorAdd: 0, coolMult: 1.06, heatCapMult: 1.32, ciwsMult: 1.0, speedMult: 0.98, turretMult: 1.0, fcsMult: 1.0 },
    ciws: { id: 'ciws', name: '强化自动近防阵', desc: '自动拦截率 ×2.1', hpMult: 1.04, armorAdd: 0.02, coolMult: 1.0, heatCapMult: 1.0, ciwsMult: 2.1, speedMult: 1.02, turretMult: 1.0, fcsMult: 1.0 },
    reactor: { id: 'reactor', name: '聚变主反应堆', desc: '热容 +30% · 散热 +24%', hpMult: 1.04, armorAdd: 0.01, coolMult: 1.24, heatCapMult: 1.30, ciwsMult: 1.0, speedMult: 1.05, turretMult: 1.0, fcsMult: 1.0 },
    fcs_array: { id: 'fcs_array', name: '相控阵火控阵列', desc: '炮塔 +28% · 锁定+', hpMult: 1.0, armorAdd: 0, coolMult: 1.05, heatCapMult: 1.06, ciwsMult: 1.28, speedMult: 1.0, turretMult: 1.28, fcsMult: 1.35 }
  };

  const ORBITS = {
    leo: { id: 'leo', label: 'LEO · 408 KM', mode: 0, bounce: [0.18, 0.38, 0.68], limb: [0.32, 0.68, 1.0], sunDir: [0.68, 0.42, -0.58] },
    polar: { id: 'polar', label: 'SSO · 710 KM', mode: 1, bounce: [0.16, 0.44, 0.46], limb: [0.22, 0.88, 0.72], sunDir: [0.52, 0.28, -0.80] },
    lunar: { id: 'lunar', label: 'LLO · 120 KM', mode: 2, bounce: [0.24, 0.25, 0.28], limb: [0.62, 0.66, 0.72], sunDir: [0.78, 0.36, -0.50] }
  };

  /* ================================================================
   * 2. WEB AUDIO SYNTHESIS
   * ================================================================ */
  const Sound = (() => {
    let ctx = null, muted = false, lastShot = 0;
    function unlock() {
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) ctx = new AC();
      }
      if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
    }
    function setMuted(m) { muted = m; return muted; }
    function isMuted() { return muted; }
    function noiseBuf(dur) {
      const len = Math.floor(ctx.sampleRate * dur);
      const b = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = b.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      return b;
    }
    function tone(type, f1, f2, dur, vol, lpFreq = 0) {
      if (muted || !ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator(), g = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(f1, now);
      osc.frequency.exponentialRampToValueAtTime(Math.max(15, f2), now + dur);
      g.gain.setValueAtTime(vol, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + dur);
      if (lpFreq > 0) {
        const f = ctx.createBiquadFilter(); f.type = 'lowpass';
        f.frequency.setValueAtTime(lpFreq, now);
        osc.connect(f).connect(g).connect(ctx.destination);
      } else osc.connect(g).connect(ctx.destination);
      osc.start(now); osc.stop(now + dur + 0.02);
    }
    function noise(dur, vol, ftype, f1, f2) {
      if (muted || !ctx) return;
      const now = ctx.currentTime;
      const src = ctx.createBufferSource(); src.buffer = noiseBuf(dur);
      const f = ctx.createBiquadFilter(); f.type = ftype;
      f.frequency.setValueAtTime(f1, now);
      f.frequency.exponentialRampToValueAtTime(Math.max(40, f2), now + dur);
      const g = ctx.createGain();
      g.gain.setValueAtTime(vol, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + dur);
      src.connect(f).connect(g).connect(ctx.destination);
      src.start(now);
    }
    return {
      unlock, setMuted, isMuted,
      playRailgun() { const n = performance.now(); if (n - lastShot < 40) return; lastShot = n; tone('sawtooth', 240, 48, 0.16, 0.19, 1500); },
      playAutocannon() { const n = performance.now(); if (n - lastShot < 35) return; lastShot = n; tone('triangle', 200, 60, 0.07, 0.11); },
      playHeavyCannon() { tone('sine', 148, 28, 0.35, 0.28); noise(0.22, 0.16, 'lowpass', 720, 120); },
      playMissileLaunch() { noise(0.34, 0.15, 'bandpass', 520, 1850); },
      playFlareVent() { noise(0.42, 0.15, 'highpass', 1400, 500); },
      playHit(v = 0.07) { tone('square', 120 + Math.random() * 50, 44, 0.06, v, 480); },
      playSpecial() { tone('triangle', 320, 740, 0.16, 0.18); tone('sine', 620, 180, 0.4, 0.14); },
      playExplosion(big = false) {
        tone('sine', big ? 92 : 120, 22, big ? 0.85 : 0.35, big ? 0.32 : 0.18);
        noise(big ? 0.78 : 0.32, big ? 0.24 : 0.12, 'lowpass', big ? 680 : 880, 90);
      }
    };
  })();

  /* ================================================================
   * 3. MINIMAL SOLID MAT4 / VEC3 MATH (COLUMN-MAJOR)
   * ================================================================ */
  const m4 = {
    create() { const o = new Float32Array(16); o[0]=o[5]=o[10]=o[15]=1; return o; },
    identity(o) { o.fill(0); o[0]=o[5]=o[10]=o[15]=1; return o; },
    mul(o, a, b) {
      const a00=a[0],a01=a[1],a02=a[2],a03=a[3],
            a10=a[4],a11=a[5],a12=a[6],a13=a[7],
            a20=a[8],a21=a[9],a22=a[10],a23=a[11],
            a30=a[12],a31=a[13],a32=a[14],a33=a[15];
      for (let i = 0; i < 4; i++) {
        const b0=b[i*4], b1=b[i*4+1], b2=b[i*4+2], b3=b[i*4+3];
        o[i*4]   = b0*a00 + b1*a10 + b2*a20 + b3*a30;
        o[i*4+1] = b0*a01 + b1*a11 + b2*a21 + b3*a31;
        o[i*4+2] = b0*a02 + b1*a12 + b2*a22 + b3*a32;
        o[i*4+3] = b0*a03 + b1*a13 + b2*a23 + b3*a33;
      }
      return o;
    },
    perspective(o, fovy, aspect, near, far) {
      const f = 1 / Math.tan(fovy * 0.5), nf = 1 / (near - far);
      o.fill(0);
      o[0] = f / aspect; o[5] = f; o[10] = (far + near) * nf; o[11] = -1; o[14] = 2 * far * near * nf;
      return o;
    },
    lookAt(o, eye, center, up) {
      let zx = eye[0]-center[0], zy = eye[1]-center[1], zz = eye[2]-center[2];
      let len = Math.hypot(zx, zy, zz) || 1; zx/=len; zy/=len; zz/=len;
      let xx = up[1]*zz - up[2]*zy, xy = up[2]*zx - up[0]*zz, xz = up[0]*zy - up[1]*zx;
      len = Math.hypot(xx, xy, xz) || 1; xx/=len; xy/=len; xz/=len;
      const yx = zy*xz - zz*xy, yy = zz*xx - zx*xz, yz = zx*xy - zy*xx;
      o[0]=xx; o[1]=yx; o[2]=zx; o[3]=0;
      o[4]=xy; o[5]=yy; o[6]=zy; o[7]=0;
      o[8]=xz; o[9]=yz; o[10]=zz; o[11]=0;
      o[12]=-(xx*eye[0]+xy*eye[1]+xz*eye[2]);
      o[13]=-(yx*eye[0]+yy*eye[1]+yz*eye[2]);
      o[14]=-(zx*eye[0]+zy*eye[1]+zz*eye[2]);
      o[15]=1;
      return o;
    },
    fromTRS(o, tx, ty, tz, rx, ry, rz, sx, sy, sz) {
      // Rotation order: Ry * Rx * Rz (proper right-handed)
      const cx=Math.cos(rx), sxr=Math.sin(rx);
      const cy=Math.cos(ry), syr=Math.sin(ry);
      const cz=Math.cos(rz), szr=Math.sin(rz);
      const r00 = cy*cz + syr*sxr*szr, r01 = cz*syr*sxr - cy*szr, r02 = syr*cx;
      const r10 = cx*szr,               r11 = cx*cz,               r12 = -sxr;
      const r20 = cy*sxr*szr - syr*cz, r21 = syr*szr + cy*cz*sxr, r22 = cy*cx;
      o[0]=r00*sx; o[1]=r10*sx; o[2]=r20*sx; o[3]=0;
      o[4]=r01*sy; o[5]=r11*sy; o[6]=r21*sy; o[7]=0;
      o[8]=r02*sz; o[9]=r12*sz; o[10]=r22*sz; o[11]=0;
      o[12]=tx; o[13]=ty; o[14]=tz; o[15]=1;
      return o;
    },
    fromShip(o, x, y, z, heading, pitch, roll) {
      // Ry(-heading) maps local +X -> (cos h, 0, sin h), +Y -> up, +Z -> (-sin h, 0, cos h)
      return m4.fromTRS(o, x, y, z, roll, -heading, pitch, 1, 1, 1);
    },
    normalMat3(out9, m) {
      const a00=m[0],a01=m[1],a02=m[2], a10=m[4],a11=m[5],a12=m[6], a20=m[8],a21=m[9],a22=m[10];
      const b01 = a22*a11 - a12*a21, b11 = -a22*a10 + a12*a20, b21 = a21*a10 - a11*a20;
      let det = a00*b01 + a01*b11 + a02*b21;
      if (Math.abs(det) < 1e-8) { out9[0]=out9[4]=out9[8]=1; out9[1]=out9[2]=out9[3]=out9[5]=out9[6]=out9[7]=0; return out9; }
      det = 1 / det;
      out9[0] = b01*det; out9[1] = b11*det; out9[2] = b21*det;
      out9[3] = (-a22*a01 + a02*a21)*det; out9[4] = (a22*a00 - a02*a20)*det; out9[5] = (-a21*a00 + a01*a20)*det;
      out9[6] = (a12*a01 - a02*a11)*det;  out9[7] = (-a12*a00 + a02*a10)*det; out9[8] = (a11*a00 - a01*a10)*det;
      return out9;
    },
    invert(out, a) {
      const a00=a[0],a01=a[1],a02=a[2],a03=a[3],a10=a[4],a11=a[5],a12=a[6],a13=a[7],
            a20=a[8],a21=a[9],a22=a[10],a23=a[11],a30=a[12],a31=a[13],a32=a[14],a33=a[15];
      const b00=a00*a11-a01*a10, b01=a00*a12-a02*a10, b02=a00*a13-a03*a10,
            b03=a01*a12-a02*a11, b04=a01*a13-a03*a11, b05=a02*a13-a03*a12,
            b06=a20*a31-a21*a30, b07=a20*a32-a22*a30, b08=a20*a33-a23*a30,
            b09=a21*a32-a22*a31, b10=a21*a33-a23*a31, b11=a22*a33-a23*a32;
      let det = b00*b11-b01*b10+b02*b09+b03*b08-b04*b07+b05*b06;
      if (!det) return null;
      det = 1 / det;
      out[0]=(a11*b11-a12*b10+a13*b09)*det; out[1]=(a02*b10-a01*b11-a03*b09)*det;
      out[2]=(a31*b05-a32*b04+a33*b03)*det; out[3]=(a22*b04-a21*b05-a23*b03)*det;
      out[4]=(a12*b08-a10*b11-a13*b07)*det; out[5]=(a00*b11-a02*b08+a03*b07)*det;
      out[6]=(a32*b02-a30*b05-a33*b01)*det; out[7]=(a20*b05-a22*b02+a23*b01)*det;
      out[8]=(a10*b10-a11*b08+a13*b06)*det; out[9]=(a01*b08-a00*b10-a03*b06)*det;
      out[10]=(a30*b04-a31*b02+a33*b00)*det; out[11]=(a21*b02-a20*b04-a23*b00)*det;
      out[12]=(a11*b07-a10*b09-a12*b06)*det; out[13]=(a00*b09-a01*b07+a02*b06)*det;
      out[14]=(a31*b01-a30*b03-a32*b00)*det; out[15]=(a20*b03-a21*b01+a22*b00)*det;
      return out;
    },
    transformVec4(m, x, y, z, w) {
      return [
        m[0]*x + m[4]*y + m[8]*z  + m[12]*w,
        m[1]*x + m[5]*y + m[9]*z  + m[13]*w,
        m[2]*x + m[6]*y + m[10]*z + m[14]*w,
        m[3]*x + m[7]*y + m[11]*z + m[15]*w
      ];
    }
  };

  /* ================================================================
   * 4. WEBGL2 CONTEXT & PHOTOREALISTIC PBR / PLANET SHADERS
   * ================================================================ */
  const glCanvas = document.getElementById('gl-canvas');
  const hudCanvas = document.getElementById('hud-canvas');
  const hctx = hudCanvas.getContext('2d');
  const radarCanvas = document.getElementById('radar-canvas');
  const rctx = radarCanvas.getContext('2d');

  const gl = glCanvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' });
  if (!gl) {
    document.body.innerHTML = '<div style="padding:40px;color:#fff;font-family:sans-serif">您的浏览器不支持 WebGL2，无法渲染 3D 太空战舰画面。</div>';
    return;
  }

  let viewW = window.innerWidth, viewH = window.innerHeight, dpr = Math.min(window.devicePixelRatio || 1, 2);
  function resizeAll() {
    viewW = window.innerWidth; viewH = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    glCanvas.width = Math.floor(viewW * dpr);
    glCanvas.height = Math.floor(viewH * dpr);
    hudCanvas.width = Math.floor(viewW * dpr);
    hudCanvas.height = Math.floor(viewH * dpr);
    hctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    gl.viewport(0, 0, glCanvas.width, glCanvas.height);
  }
  window.addEventListener('resize', resizeAll);
  resizeAll();

  function compileProgram(vsSrc, fsSrc, label) {
    const mk = (type, src) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        console.error(label, type === gl.VERTEX_SHADER ? 'VS' : 'FS', gl.getShaderInfoLog(sh));
      }
      return sh;
    };
    const p = gl.createProgram();
    gl.attachShader(p, mk(gl.VERTEX_SHADER, vsSrc));
    gl.attachShader(p, mk(gl.FRAGMENT_SHADER, fsSrc));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) console.error(label, 'LINK', gl.getProgramInfoLog(p));
    return p;
  }

  // ---- SHADER 1: HARD SCI-FI COOK-TORRANCE PBR STATION SHADER ----
  const PBR_VS = `#version 300 es
  precision highp float;
  layout(location=0) in vec3 aPos;
  layout(location=1) in vec3 aNorm;
  layout(location=2) in vec2 aUV;

  uniform mat4 uModel;
  uniform mat4 uVP;
  uniform mat3 uNormalMat;
  uniform vec2 uUVScale;

  out vec3 vWorldPos;
  out vec3 vNormal;
  out vec2 vUV;
  out vec3 vLocalPos;

  void main() {
    vec4 wp = uModel * vec4(aPos, 1.0);
    vWorldPos = wp.xyz;
    vNormal = normalize(uNormalMat * aNorm);
    vUV = aUV * uUVScale;
    vLocalPos = aPos;
    gl_Position = uVP * wp;
  }`;

  const PBR_FS = `#version 300 es
  precision highp float;

  in vec3 vWorldPos;
  in vec3 vNormal;
  in vec2 vUV;
  in vec3 vLocalPos;

  uniform vec3 uCamPos;
  uniform vec3 uSunDir;
  uniform vec3 uEarthBounce;
  uniform vec3 uAlbedo;
  uniform vec3 uAccent;
  uniform float uMetal;
  uniform float uRough;
  uniform float uHeat;
  uniform float uDmg;
  uniform int uMatType; // 0 hull, 1 titanium/truss, 2 gold MLI, 3 solar, 4 radiator, 5 dark armor, 6 paint stripe, 7 emissive, 8 window/glass
  uniform vec3 uEmissive;

  uniform sampler2D uTexHullAlb;
  uniform sampler2D uTexHullNorm;
  uniform sampler2D uTexGoldNorm;
  uniform sampler2D uTexSolarAlb;
  uniform sampler2D uTexSolarNorm;
  uniform sampler2D uTexArmorAlb;
  uniform sampler2D uTexArmorNorm;
  uniform sampler2D uTexRadNorm;

  out vec4 fragColor;

  const float PI = 3.14159265;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f*f*(3.0 - 2.0*f);
    return mix(
      mix(hash21(i), hash21(i + vec2(1.0,0.0)), f.x),
      mix(hash21(i + vec2(0.0,1.0)), hash21(i + vec2(1.0,1.0)), f.x),
      f.y
    );
  }

  // Screen-space derivative cotangent frame normal mapping (works smoothly on every curved mesh!)
  vec3 perturbNormal(vec3 N, vec3 p, vec2 uv, vec3 mapN, float strength) {
    vec3 dp1 = dFdx(p);
    vec3 dp2 = dFdy(p);
    vec2 duv1 = dFdx(uv);
    vec2 duv2 = dFdy(uv);
    vec3 dp2perp = cross(dp2, N);
    vec3 dp1perp = cross(N, dp1);
    vec3 T = dp2perp * duv1.x + dp1perp * duv2.x;
    vec3 B = dp2perp * duv1.y + dp1perp * duv2.y;
    float det = max(dot(T, T), dot(B, B));
    if (det < 1e-8) return N;
    float invmax = inversesqrt(det);
    vec3 tn = mapN * 2.0 - 1.0;
    tn.xy *= strength;
    return normalize(T * (tn.x * invmax) + B * (tn.y * invmax) + N * max(tn.z, 0.05));
  }

  vec3 aces(vec3 x) {
    return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14), 0.0, 1.0);
  }

  float D_GGX(float NdotH, float r) {
    float a = r*r; float a2 = a*a;
    float d = NdotH*NdotH*(a2 - 1.0) + 1.0;
    return a2 / max(PI * d * d, 1e-5);
  }
  float G_Schlick(float NdotV, float r) {
    float k = (r + 1.0); k = (k*k)/8.0;
    return NdotV / (NdotV*(1.0 - k) + k);
  }

  void main() {
    if (uMatType == 7) {
      vec3 c = aces(uEmissive);
      fragColor = vec4(pow(c, vec3(1.0/2.2)), 1.0);
      return;
    }

    vec3 N = normalize(vNormal);
    vec3 V = normalize(uCamPos - vWorldPos);
    vec3 L = normalize(uSunDir);

    vec3 albedo = uAlbedo;
    float metal = uMetal;
    float rough = uRough;
    vec3 emis = vec3(0.0);

    if (uMatType == 0) {
      // High-res riveted white/ivory pressurized aerospace panels + normal map & subtle weathering
      vec4 tAlb = texture(uTexHullAlb, vUV);
      vec3 tNorm = texture(uTexHullNorm, vUV).xyz;
      N = perturbNormal(N, vWorldPos, vUV, tNorm, 1.25);
      float seamAO = mix(0.60, 1.0, smoothstep(0.10, 0.48, tNorm.z));
      albedo = uAlbedo * tAlb.rgb * seamAO * 0.94;
      rough = clamp(uRough + (tAlb.a - 0.5) * 0.34 + (1.0 - seamAO) * 0.38, 0.20, 0.88);
      metal = mix(uMetal, 0.56, smoothstep(0.62, 0.88, 1.0 - tAlb.r));
      // Subtle scorch & micrometeoroid pitting when damaged
      if (uDmg > 0.22) {
        float sc = smoothstep(0.54 - uDmg * 0.30, 0.78, noise(vUV * 4.5 + vec2(3.1, 1.7)));
        albedo = mix(albedo, vec3(0.06, 0.055, 0.05), sc * uDmg * 0.82);
        rough = mix(rough, 0.92, sc * uDmg * 0.75);
      }
    } else if (uMatType == 1) {
      // CNC-machined brushed titanium / gun barrels / structural truss struts
      vec3 tNorm = texture(uTexHullNorm, vUV).xyz;
      float streak = noise(vUV * vec2(44.0, 5.0)) * 0.55 + noise(vUV * vec2(9.0, 32.0)) * 0.45;
      float microWear = noise(vUV * 16.0);
      N = perturbNormal(N, vWorldPos, vUV, tNorm, 0.22);
      albedo = uAlbedo * (0.86 + streak * 0.16 + microWear * 0.05);
      rough = clamp(uRough + (streak - 0.5) * 0.14, 0.16, 0.56);
      metal = clamp(uMetal, 0.78, 0.96);
    } else if (uMatType == 2) {
      // Gleaming 24K quilted & crinkled Gold Kapton MLI thermal foil (NASA mirror-gold!)
      vec3 tNorm = texture(uTexGoldNorm, vUV).xyz;
      N = perturbNormal(N, vWorldPos, vUV, tNorm, 1.05);
      float cr = tNorm.z;
      albedo = pow(max(uAlbedo, 0.0), vec3(1.08)) * vec3(1.48, 0.80, 0.22) * (0.80 + 0.30 * cr);
      metal = 0.96;
      rough = clamp(0.14 + (1.0 - cr) * 0.16, 0.11, 0.38);
    } else if (uMatType == 3) {
      // Deep royal sapphire / copper-gold multi-junction solar wing (crisp silver grid without grey mip wash!)
      vec4 tSol = texture(uTexSolarAlb, vUV);
      vec3 tNorm = texture(uTexSolarNorm, vUV).xyz;
      N = perturbNormal(N, vWorldPos, vUV, tNorm, 0.95);
      vec3 deepBase = pow(max(uAlbedo, 0.0), vec3(1.14));
      vec3 cellTint = mix(deepBase * 0.78, deepBase * 1.48, tSol.r);
      albedo = mix(cellTint, mix(vec3(0.76, 0.84, 0.94), uAccent, 0.24), tSol.g * 0.62);
      albedo = mix(albedo, vec3(0.84, 0.90, 0.98), tSol.b * 0.22);
      metal = mix(0.30, 0.86, max(tSol.g, tSol.b * 0.5));
      rough = mix(0.10, 0.36, max(tSol.g, tSol.b * 0.5));
      // Subtle sapphire / copper-gold anti-reflective sheen
      float irid = pow(1.0 - max(dot(N, V), 0.0), 3.0);
      albedo += mix(vec3(0.03, 0.16, 0.42), vec3(0.24, 0.13, 0.02), step(0.18, uAlbedo.r)) * irid * (1.0 - tSol.g * 0.7);
    } else if (uMatType == 4) {
      // Corrugated Liquid-Ammonia Thermal Radiator Panels (blackbody orange glow along fluid channels!)
      vec3 tNorm = texture(uTexRadNorm, vUV).xyz;
      N = perturbNormal(N, vWorldPos, vUV, tNorm, 1.15);
      float ch = tNorm.z;
      albedo = uAlbedo * (0.85 + 0.18 * ch);
      rough = 0.28;
      float ht = clamp((uHeat - 0.22) / 0.78, 0.0, 1.0);
      float channelGlow = smoothstep(0.35, 0.95, 1.0 - tNorm.x * 0.5);
      vec3 glowCol = mix(vec3(0.95, 0.22, 0.03), vec3(1.5, 0.72, 0.26), smoothstep(0.35, 1.0, ht));
      emis = glowCol * ht * ht * (1.6 + 1.1 * channelGlow);
      albedo = mix(albedo, vec3(0.32, 0.14, 0.08), ht * 0.48);
    } else if (uMatType == 5) {
      // Heavy bolted gunmetal Whipple armor plating (crisp seams, corner AO, micro-wear)
      vec4 tArm = texture(uTexArmorAlb, vUV);
      vec3 tNorm = texture(uTexArmorNorm, vUV).xyz;
      N = perturbNormal(N, vWorldPos, vUV, tNorm, 0.88);
      float seamAO = mix(0.68, 1.0, smoothstep(0.12, 0.48, tNorm.z));
      albedo = uAlbedo * (0.78 + tArm.rgb * 0.40) * seamAO;
      metal = 0.85;
      rough = clamp(0.24 + tArm.a * 0.22, 0.18, 0.60);
    } else if (uMatType == 6) {
      // Satin-matte aerospace enamel mission band with crisp panel seams
      vec3 tNorm = texture(uTexHullNorm, vUV).xyz;
      N = perturbNormal(N, vWorldPos, vUV, tNorm, 0.72);
      float seamAO = mix(0.68, 1.0, smoothstep(0.10, 0.48, tNorm.z));
      albedo = pow(max(uAlbedo, 0.0), vec3(1.24)) * seamAO * 0.96;
      metal = 0.08;
      rough = 0.36;
    } else if (uMatType == 8) {
      // Dark sapphire reflective viewport / cupola glass
      albedo = vec3(0.02, 0.055, 0.13);
      metal = 0.90;
      rough = 0.05;
    }

    vec3 H = normalize(V + L);
    float NdotL = max(dot(N, L), 0.0);
    float NdotV = max(dot(N, V), 0.001);
    float NdotH = max(dot(N, H), 0.0);

    vec3 F0 = mix(vec3(0.04), albedo, metal);
    vec3 F = F0 + (1.0 - F0) * pow(1.0 - max(dot(H, V), 0.0), 5.0);
    float D = D_GGX(NdotH, rough);
    float G = G_Schlick(NdotV, rough) * G_Schlick(NdotL, rough);
    vec3 spec = (D * G * F) / max(4.0 * NdotV * NdotL, 1e-4);
    vec3 kD = (1.0 - F) * (1.0 - metal);

    // Crisp orbital sunlight (high-contrast NASA photographic chiaroscuro)
    vec3 sunCol = vec3(4.45, 4.25, 3.92);
    vec3 color = (kD * albedo / PI + spec) * sunCol * NdotL;

    // Rich cool blue Earthshine fill from below (-Y)
    float earthFactor = max(dot(N, vec3(0.0, -1.0, 0.0)), 0.0) * 0.85 + 0.10;
    vec3 bounceCol = uEarthBounce * 0.68;
    color += albedo * bounceCol * earthFactor * (1.0 - metal * 0.54);

    // Very subtle sky bounce so shadowed recesses stay deep & tactile
    vec3 fillL = normalize(vec3(-L.x, 0.30, -L.z));
    float fillDiff = max(dot(N, fillL), 0.0) * 0.08;
    color += albedo * (uEarthBounce * 0.38 + vec3(0.05, 0.08, 0.14)) * fillDiff * (1.0 - metal * 0.45);

    // Horizon specular reflection on underside metals/glass/solar wings
    vec3 R = reflect(-V, N);
    float planetRef = smoothstep(0.30, -0.78, R.y);
    color += mix(F0, albedo, 0.18) * uEarthBounce * planetRef * (1.0 - rough) * 0.92;

    // Crisp Fresnel rim edge against deep vacuum
    float rim = pow(1.0 - NdotV, 4.0);
    color += (vec3(0.20, 0.42, 0.78) + uEarthBounce * 0.36) * rim * 0.22;

    color += albedo * 0.010 + emis;
    color = aces(color);
    fragColor = vec4(pow(color, vec3(1.0/2.2)), 1.0);
  }`;

  // ---- SHADER 2: PHOTOREALISTIC PLANET & RAYLEIGH ATMOSPHERE ----
  const PLANET_VS = `#version 300 es
  precision highp float;
  layout(location=0) in vec3 aPos;
  layout(location=1) in vec3 aNorm;
  uniform mat4 uModel;
  uniform mat4 uVP;
  out vec3 vLocalDir;
  out vec3 vWorldPos;
  out vec3 vNormal;
  void main() {
    vLocalDir = normalize(aPos);
    vec4 wp = uModel * vec4(aPos, 1.0);
    vWorldPos = wp.xyz;
    vNormal = normalize(mat3(uModel) * aNorm);
    gl_Position = uVP * wp;
  }`;

  const PLANET_FS = `#version 300 es
  precision highp float;
  in vec3 vLocalDir;
  in vec3 vWorldPos;
  in vec3 vNormal;
  uniform vec3 uCamPos;
  uniform vec3 uSunDir;
  uniform vec3 uScroll;
  uniform float uTime;
  uniform int uOrbitMode; // 0 LEO, 1 Polar, 2 Lunar
  out vec4 fragColor;

  float hash31(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x*p.y*p.z*(p.x+p.y+p.z));
  }
  float n3(vec3 x) {
    vec3 i = floor(x), f = fract(x);
    f = f*f*(3.0-2.0*f);
    return mix(
      mix(mix(hash31(i+vec3(0,0,0)), hash31(i+vec3(1,0,0)), f.x),
          mix(hash31(i+vec3(0,1,0)), hash31(i+vec3(1,1,0)), f.x), f.y),
      mix(mix(hash31(i+vec3(0,0,1)), hash31(i+vec3(1,0,1)), f.x),
          mix(hash31(i+vec3(0,1,1)), hash31(i+vec3(1,1,1)), f.x), f.y),
      f.z);
  }
  float fbm(vec3 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 6; i++) {
      v += a * n3(p);
      p = p * 2.11 + vec3(1.7, 3.1, -2.3);
      a *= 0.49;
    }
    return v;
  }
  vec3 aces(vec3 x) { return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14), 0.0, 1.0); }

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(uCamPos - vWorldPos);
    vec3 L = normalize(uSunDir);
    float NdotL = dot(N, L);
    float day = smoothstep(-0.18, 0.30, NdotL);
    float fres = pow(1.0 - max(dot(N, V), 0.0), 3.4);

    vec3 p = vLocalDir * 7.2 + uScroll;
    vec3 col = vec3(0.0);

    if (uOrbitMode == 2) {
      float base = fbm(p * 1.4);
      float fine = fbm(p * 6.4);
      float micro = n3(p * 24.0);
      float c = n3(p * 11.0);
      float craters = smoothstep(0.56, 0.72, c) * 0.25;
      float mare = smoothstep(0.42, 0.62, base);
      vec3 regolith = mix(vec3(0.16, 0.17, 0.19), vec3(0.46, 0.47, 0.49), mare);
      regolith *= 0.76 + fine * 0.38 + micro * 0.10 - craters;
      col = regolith * max(NdotL, 0.0) * 2.7 + vec3(0.014, 0.016, 0.020);
      col += vec3(0.28, 0.32, 0.38) * fres * max(NdotL + 0.35, 0.0) * 0.28;
    } else {
      // Domain-warped coastlines & crisp swirling storm/cloud decks!
      vec3 warp = vec3(fbm(p * 1.4), fbm(p * 1.4 + vec3(4.2, 1.3, 2.7)), fbm(p * 1.4 + vec3(-2.1, 3.4, 0.8))) * 0.48;
      float land = fbm(p * 1.05 + warp);
      float detail = fbm(p * 4.8 + vec3(2.1));
      vec3 cWarp = vec3(fbm(p * 2.1 + warp), fbm(p * 2.1 + vec3(6.3, 1.1, -3.2)), 0.0) * 0.56;
      float cloudW = fbm(p * 2.6 + cWarp + vec3(uTime * 0.005, 0.0, -uTime * 0.003));
      float cloudFine = fbm(p * 9.0 + cWarp * 0.5 + vec3(uTime * 0.008, 0.0, 0.0));
      float cloudMask = smoothstep(0.49, 0.72, cloudW * 0.72 + cloudFine * 0.34);

      vec3 ocean, ground, limbCol;
      if (uOrbitMode == 1) {
        ocean = mix(vec3(0.015, 0.07, 0.20), vec3(0.04, 0.19, 0.34), detail);
        ground = mix(vec3(0.55, 0.69, 0.76), vec3(0.86, 0.92, 0.96), smoothstep(0.46, 0.70, land));
        limbCol = vec3(0.18, 0.86, 0.72);
      } else {
        ocean = mix(vec3(0.008, 0.06, 0.26), vec3(0.025, 0.17, 0.44), detail);
        vec3 coast = vec3(0.035, 0.30, 0.52);
        float shelf = smoothstep(0.43, 0.505, land) * (1.0 - smoothstep(0.505, 0.55, land));
        ocean = mix(ocean, coast, shelf * 0.58);
        ground = mix(vec3(0.09, 0.20, 0.11), vec3(0.42, 0.35, 0.22), smoothstep(0.50, 0.76, detail));
        limbCol = vec3(0.16, 0.58, 1.0);
      }
      float isLand = smoothstep(0.53, 0.57, land); // More dramatic deep ocean coverage like pasted.png
      vec3 surf = mix(ocean, ground, isLand);

      vec3 H = normalize(V + L);
      float spec = pow(max(dot(N, H), 0.0), 72.0) * (1.0 - isLand) * (1.0 - cloudMask) * max(NdotL, 0.0);

      vec3 lit = surf * (max(NdotL, 0.0) * 2.05 + 0.025) + vec3(1.2, 1.12, 1.0) * spec * 1.1;
      vec3 cloudCol = vec3(0.96, 0.98, 1.0) * (max(NdotL, 0.0) * 1.85 + 0.035);
      // Soft cloud shadow depth tint over ocean
      float cloudShadow = smoothstep(0.45, 0.72, cloudW) * (1.0 - cloudMask) * 0.22;
      lit *= (1.0 - cloudShadow);
      col = mix(lit, cloudCol, cloudMask * 0.88);

      if (uOrbitMode == 0 && isLand > 0.2) {
        float city = smoothstep(0.68, 0.88, n3(p * 18.0)) * smoothstep(0.55, 0.72, n3(p * 52.0));
        col += vec3(1.4, 0.92, 0.42) * city * (1.0 - day) * (1.0 - cloudMask * 0.7) * 1.8;
      }
      if (uOrbitMode == 1) {
        float aur = sin(p.x * 2.6 + uTime * 0.55) * cos(p.z * 2.1 - uTime * 0.35);
        float band = smoothstep(0.55, 0.92, aur) * smoothstep(0.2, 0.9, fres);
        col += mix(vec3(0.15, 0.95, 0.62), vec3(0.22, 0.68, 0.95), 0.5 + 0.5 * sin(uTime + p.x)) * band * 1.4;
      }
      col = mix(col, limbCol * (0.24 + 0.95 * max(NdotL + 0.20, 0.0)), fres * 0.68);
    }

    col = aces(col);
    fragColor = vec4(pow(col, vec3(1.0/2.2)), 1.0);
  }`;

  // ---- SHADER 3: ADDITIVE ATMOSPHERE HALO (FRONT-CULL INNER SCATTER) ----
  const ATMO_FS = `#version 300 es
  precision highp float;
  in vec3 vWorldPos;
  in vec3 vNormal;
  uniform vec3 uCamPos;
  uniform vec3 uSunDir;
  uniform vec3 uLimbColor;
  out vec4 fragColor;
  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(uCamPos - vWorldPos);
    // Crisp razor-thin orbital Rayleigh blue limb fading rapidly into vacuum!
    float ndv = clamp(-dot(N, V), 0.0, 1.0);
    float outerFade = smoothstep(0.03, 0.26, ndv);
    float innerPeak = exp(-pow((ndv - 0.33) * 7.2, 2.0));
    float sun = smoothstep(-0.30, 0.42, dot(N, normalize(uSunDir)));
    float a = innerPeak * outerFade * (0.22 + 0.78 * sun) * 0.92;
    fragColor = vec4(uLimbColor * a * 1.32, a);
  }`;

  // ---- SHADER 4: VOLUMETRIC UNLIT / GLOW / THRUSTER / BILLBOARD ----
  const FX_VS = `#version 300 es
  precision highp float;
  layout(location=0) in vec3 aPos;
  layout(location=1) in vec3 aNorm;
  layout(location=2) in vec2 aUV;
  uniform mat4 uModel;
  uniform mat4 uVP;
  out vec2 vUV;
  out vec3 vNormal;
  out vec3 vWorldPos;
  void main() {
    vec4 wp = uModel * vec4(aPos, 1.0);
    vWorldPos = wp.xyz;
    vNormal = normalize(mat3(uModel) * aNorm);
    vUV = aUV;
    gl_Position = uVP * wp;
  }`;

  const FX_FS = `#version 300 es
  precision highp float;
  in vec2 vUV;
  in vec3 vNormal;
  in vec3 vWorldPos;
  uniform vec3 uColor;
  uniform float uAlpha;
  uniform int uFxMode; // 0 soft disc billboard, 1 solid/tracer, 2 fresnel shield/shockwave, 3 thruster cone
  uniform vec3 uCamPos;
  out vec4 fragColor;
  void main() {
    if (uFxMode == 0) {
      float d = length(vUV - 0.5) * 2.0;
      float g = exp(-d * d * 4.2) * (1.0 - smoothstep(0.75, 1.0, d));
      fragColor = vec4(uColor * g * uAlpha, g * uAlpha);
    } else if (uFxMode == 2) {
      vec3 V = normalize(uCamPos - vWorldPos);
      float f = pow(1.0 - abs(dot(normalize(vNormal), V)), 2.4);
      fragColor = vec4(uColor * (0.18 + f * 1.6) * uAlpha, (0.18 + f) * uAlpha);
    } else if (uFxMode == 3) {
      float t = clamp(1.0 - vUV.x, 0.0, 1.0);
      fragColor = vec4(uColor * t * uAlpha, t * uAlpha);
    } else {
      fragColor = vec4(uColor * uAlpha, uAlpha);
    }
  }`;

  // ---- SHADER 5: STARFIELD & SUN DISC ----
  const STAR_VS = `#version 300 es
  precision highp float;
  layout(location=0) in vec3 aDir;
  layout(location=1) in vec3 aCol;
  layout(location=2) in float aSize;
  uniform mat4 uVP;
  uniform vec3 uCamPos;
  out vec3 vCol;
  void main() {
    vCol = aCol;
    gl_Position = uVP * vec4(uCamPos + aDir * 4200.0, 1.0);
    gl_PointSize = aSize;
  }`;
  const STAR_FS = `#version 300 es
  precision highp float;
  in vec3 vCol;
  out vec4 fragColor;
  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    float a = smoothstep(1.0, 0.1, d);
    fragColor = vec4(vCol * a, a);
  }`;

  const progPBR = compileProgram(PBR_VS, PBR_FS, 'PBR');
  const progPlanet = compileProgram(PLANET_VS, PLANET_FS, 'Planet');
  const progAtmo = compileProgram(PLANET_VS, ATMO_FS, 'Atmo');
  const progFX = compileProgram(FX_VS, FX_FS, 'FX');
  const progStar = compileProgram(STAR_VS, STAR_FS, 'Star');

  const locPBR = {
    uModel: gl.getUniformLocation(progPBR, 'uModel'),
    uVP: gl.getUniformLocation(progPBR, 'uVP'),
    uNormalMat: gl.getUniformLocation(progPBR, 'uNormalMat'),
    uUVScale: gl.getUniformLocation(progPBR, 'uUVScale'),
    uCamPos: gl.getUniformLocation(progPBR, 'uCamPos'),
    uSunDir: gl.getUniformLocation(progPBR, 'uSunDir'),
    uEarthBounce: gl.getUniformLocation(progPBR, 'uEarthBounce'),
    uAlbedo: gl.getUniformLocation(progPBR, 'uAlbedo'),
    uAccent: gl.getUniformLocation(progPBR, 'uAccent'),
    uMetal: gl.getUniformLocation(progPBR, 'uMetal'),
    uRough: gl.getUniformLocation(progPBR, 'uRough'),
    uHeat: gl.getUniformLocation(progPBR, 'uHeat'),
    uDmg: gl.getUniformLocation(progPBR, 'uDmg'),
    uMatType: gl.getUniformLocation(progPBR, 'uMatType'),
    uEmissive: gl.getUniformLocation(progPBR, 'uEmissive'),
    uTexHullAlb: gl.getUniformLocation(progPBR, 'uTexHullAlb'),
    uTexHullNorm: gl.getUniformLocation(progPBR, 'uTexHullNorm'),
    uTexGoldNorm: gl.getUniformLocation(progPBR, 'uTexGoldNorm'),
    uTexSolarAlb: gl.getUniformLocation(progPBR, 'uTexSolarAlb'),
    uTexSolarNorm: gl.getUniformLocation(progPBR, 'uTexSolarNorm'),
    uTexArmorAlb: gl.getUniformLocation(progPBR, 'uTexArmorAlb'),
    uTexArmorNorm: gl.getUniformLocation(progPBR, 'uTexArmorNorm'),
    uTexRadNorm: gl.getUniformLocation(progPBR, 'uTexRadNorm')
  };

  /* ================================================================
   * 4B. PROCEDURAL 512x512 PBR TEXTURE & NORMAL MAP GENERATOR
   * ================================================================ */
  const anisoExt = gl.getExtension('EXT_texture_filter_anisotropic');
  const maxAniso = anisoExt ? Math.min(8, gl.getParameter(anisoExt.MAX_TEXTURE_MAX_ANISOTROPY_EXT)) : 1;

  function uploadTex(src, isLinear = false) {
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    if (src instanceof HTMLCanvasElement) {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
    } else {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, src.w, src.h, 0, gl.RGBA, gl.UNSIGNED_BYTE, src.data);
    }
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    if (anisoExt) gl.texParameterf(gl.TEXTURE_2D, anisoExt.TEXTURE_MAX_ANISOTROPY_EXT, maxAniso);
    gl.generateMipmap(gl.TEXTURE_2D);
    return tex;
  }

  function heightToNormal(height, w, h, strength = 2.6) {
    const out = new Uint8Array(w * h * 4);
    const get = (x, y) => height[((y % h + h) % h) * w + ((x % w + w) % w)];
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const dx = (get(x + 1, y) - get(x - 1, y)) * strength;
        const dy = (get(x, y + 1) - get(x, y - 1)) * strength;
        const inv = 1 / Math.hypot(dx, dy, 1);
        const i = (y * w + x) * 4;
        out[i]     = Math.max(0, Math.min(255, Math.round((-dx * inv * 0.5 + 0.5) * 255)));
        out[i + 1] = Math.max(0, Math.min(255, Math.round((-dy * inv * 0.5 + 0.5) * 255)));
        out[i + 2] = Math.max(0, Math.min(255, Math.round((inv * 0.5 + 0.5) * 255)));
        out[i + 3] = Math.max(0, Math.min(255, Math.round(get(x, y) * 255)));
      }
    }
    return { w, h, data: out };
  }

  function prng(seed) {
    let s = seed >>> 0;
    return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }

  function generatePBRTextures() {
    const S = 1024;
    const G = 512;
    const rng = prng(20261229);

    // 1. Aerospace Pressurized Hull (1024x1024: multi-tier panels, AO weathering, bolted portholes, hazard chevrons, EVA markings)
    const cH = document.createElement('canvas'); cH.width = cH.height = S;
    const ctxH = cH.getContext('2d');
    const hH = new Float32Array(S * S); hH.fill(0.58);
    ctxH.fillStyle = '#d8dee6'; ctxH.fillRect(0, 0, S, S);

    const cols = 4, rows = 4, pw = S / cols, ph = S / rows;
    for (let ry = 0; ry < rows; ry++) {
      for (let rx = 0; rx < cols; rx++) {
        const px = rx * pw, py = ry * ph;
        // Authentic subtle thermal coating variation (ivory/cool-white/anodized silver)
        const tint = rng();
        const base = Math.round(212 + (rng() - 0.5) * 26);
        const r = tint > 0.65 ? base + 5 : base - 2;
        const g = tint > 0.65 ? base + 3 : base + 1;
        const b = tint < 0.3 ? base + 8 : base + 4;
        ctxH.fillStyle = `rgb(${r},${g},${b})`;
        ctxH.fillRect(px + 2, py + 2, pw - 4, ph - 4);

        // Soft edge AO grime inside panel perimeter
        const gradTop = ctxH.createLinearGradient(0, py, 0, py + 28);
        gradTop.addColorStop(0, 'rgba(38,46,58,0.22)'); gradTop.addColorStop(1, 'rgba(38,46,58,0)');
        ctxH.fillStyle = gradTop; ctxH.fillRect(px + 2, py + 2, pw - 4, 28);
        const gradBot = ctxH.createLinearGradient(0, py + ph - 28, 0, py + ph);
        gradBot.addColorStop(0, 'rgba(38,46,58,0)'); gradBot.addColorStop(1, 'rgba(38,46,58,0.18)');
        ctxH.fillStyle = gradBot; ctxH.fillRect(px + 2, py + ph - 28, pw - 4, 28);

        // Directional attitude-thruster / orbital brushed streaking
        for (let k = 0; k < 28; k++) {
          ctxH.fillStyle = k % 2 ? 'rgba(255,255,255,0.065)' : 'rgba(24,34,48,0.045)';
          ctxH.fillRect(px + 4, py + rng() * ph, pw - 8, 1 + rng() * 2);
        }

        // Sub-panel divider seam (creates authentic ISS/Tiangong 8x8 panel density!)
        const subX = px + pw * (0.45 + (rx % 2) * 0.1);
        const subY = py + ph * 0.52;
        ctxH.strokeStyle = 'rgba(40,50,64,0.36)'; ctxH.lineWidth = 2;
        ctxH.beginPath(); ctxH.moveTo(subX, py + 6); ctxH.lineTo(subX, py + ph - 6); ctxH.stroke();
        ctxH.beginPath(); ctxH.moveTo(px + 6, subY); ctxH.lineTo(px + pw - 6, subY); ctxH.stroke();

        // Major panel groove + bevel highlight
        ctxH.strokeStyle = 'rgba(22,30,42,0.74)'; ctxH.lineWidth = 4;
        ctxH.strokeRect(px + 2, py + 2, pw - 4, ph - 4);
        ctxH.strokeStyle = 'rgba(255,255,255,0.48)'; ctxH.lineWidth = 1.6;
        ctxH.strokeRect(px + 5.5, py + 5.5, pw - 11, ph - 11);

        // Heightfield recessed major & sub seams
        for (let y = py; y < py + ph; y++) {
          const dy = Math.min(y - py, py + ph - 1 - y);
          const sdy = Math.abs(y - subY);
          const rowOff = y * S;
          for (let x = px; x < px + pw; x++) {
            const dx = Math.min(x - px, px + pw - 1 - x);
            const sdx = Math.abs(x - subX);
            const edge = Math.min(dx, dy);
            const sedge = Math.min(sdx, sdy);
            if (edge < 3) hH[rowOff + x] = 0.08;
            else if (edge < 8) hH[rowOff + x] = 0.36 + (edge - 3) * 0.05;
            else if (sedge < 1.5) hH[rowOff + x] = 0.30;
            else hH[rowOff + x] = 0.62 + (rng() - 0.5) * 0.025;
          }
        }

        // Fine aerospace perimeter rivets
        for (let i = 16; i < pw - 12; i += 24) {
          for (const yy of [py + 12, py + ph - 12]) {
            ctxH.fillStyle = 'rgba(55,66,80,0.68)';
            ctxH.beginPath(); ctxH.arc(px + i, yy, 2.2, 0, Math.PI * 2); ctxH.fill();
            hH[Math.round(yy) * S + Math.round(px + i)] = 0.94;
          }
        }
        for (let j = 28; j < ph - 18; j += 24) {
          for (const xx of [px + 12, px + pw - 12]) {
            ctxH.fillStyle = 'rgba(55,66,80,0.68)';
            ctxH.beginPath(); ctxH.arc(xx, py + j, 2.2, 0, Math.PI * 2); ctxH.fill();
            hH[Math.round(py + j) * S + Math.round(xx)] = 0.94;
          }
        }

        // Maintenance hatches, EVA grab-rails, hazard chevrons & circular bolted portholes
        if ((rx + ry) % 3 === 0) {
          ctxH.fillStyle = 'rgba(176,186,198,0.52)';
          ctxH.fillRect(px + 28, py + 30, 82, 68);
          ctxH.strokeStyle = 'rgba(28,38,52,0.75)'; ctxH.lineWidth = 3;
          ctxH.strokeRect(px + 28, py + 30, 82, 68);
          // Yellow-black hazard chevron tape
          for (let h = 0; h < 5; h++) {
            ctxH.fillStyle = h % 2 ? 'rgba(26,30,36,0.82)' : 'rgba(224,158,38,0.86)';
            ctxH.fillRect(px + 28 + h * 16, py + 18, 16, 6);
          }
          // Gold EVA handrail bar
          ctxH.strokeStyle = 'rgba(218,162,48,0.88)'; ctxH.lineWidth = 4;
          ctxH.beginPath(); ctxH.moveTo(px + 146, py + 38); ctxH.lineTo(px + 216, py + 38); ctxH.stroke();
        } else if ((rx * 2 + ry) % 4 === 1) {
          // Bolted circular spacecraft observation porthole
          const cx = px + pw * 0.72, cy = py + ph * 0.29;
          ctxH.fillStyle = '#5c6a7a';
          ctxH.beginPath(); ctxH.arc(cx, cy, 24, 0, Math.PI * 2); ctxH.fill();
          const wg = ctxH.createRadialGradient(cx - 5, cy - 5, 2, cx, cy, 17);
          wg.addColorStop(0, '#5a8eb8'); wg.addColorStop(0.55, '#192a3f'); wg.addColorStop(1, '#09111b');
          ctxH.fillStyle = wg;
          ctxH.beginPath(); ctxH.arc(cx, cy, 17, 0, Math.PI * 2); ctxH.fill();
          ctxH.strokeStyle = 'rgba(255,255,255,0.45)'; ctxH.lineWidth = 1.5;
          ctxH.beginPath(); ctxH.arc(cx, cy, 17, -2.4, -0.7); ctxH.stroke();
          for (let a = 0; a < 8; a++) {
            const ang = (a / 8) * Math.PI * 2;
            ctxH.fillStyle = '#252e3a';
            ctxH.beginPath(); ctxH.arc(cx + Math.cos(ang) * 20.5, cy + Math.sin(ang) * 20.5, 1.8, 0, Math.PI * 2); ctxH.fill();
          }
        }
        // Subtle technical stencil markings
        ctxH.fillStyle = 'rgba(38,48,64,0.52)';
        ctxH.font = 'bold 14px monospace';
        ctxH.fillText(`BAY-${rx + 1}${ry + 1}`, px + 26, py + ph - 26);
        ctxH.font = 'bold 10px monospace';
        ctxH.fillStyle = 'rgba(48,58,74,0.40)';
        ctxH.fillText(rx % 2 ? 'NO STEP' : 'RCS ZONE', px + pw - 92, py + ph - 26);
      }
    }
    const hullAlbData = ctxH.getImageData(0, 0, S, S);
    for (let i = 0; i < S * S; i++) hullAlbData.data[i * 4 + 3] = hH[i] < 0.34 ? 210 : 96;
    ctxH.putImageData(hullAlbData, 0, 0);

    // 2. Quilted & Crinkled Gold Kapton MLI Foil (512x512 with stitched diamond/square blanket seams!)
    const hG = new Float32Array(G * G);
    const pts = [];
    for (let i = 0; i < 120; i++) pts.push([rng(), rng(), rng()]);
    for (let y = 0; y < G; y++) {
      for (let x = 0; x < G; x++) {
        const u = x / G, v = y / G;
        let d1 = 9, d2 = 9, v1 = 0;
        for (let i = 0; i < pts.length; i++) {
          let dx = Math.abs(u - pts[i][0]); if (dx > 0.5) dx = 1 - dx;
          let dy = Math.abs(v - pts[i][1]); if (dy > 0.5) dy = 1 - dy;
          const d = dx * dx + dy * dy;
          if (d < d1) { d2 = d1; d1 = d; v1 = pts[i][2]; }
          else if (d < d2) d2 = d;
        }
        const crease = Math.min(1, (Math.sqrt(d2) - Math.sqrt(d1)) * 18);
        // Subtle stitched NASA MLI thermal blanket quilting grid
        const qu = Math.abs((u * 4) % 1 - 0.5);
        const qv = Math.abs((v * 4) % 1 - 0.5);
        const quilt = Math.max(qu, qv) > 0.47 ? -0.35 : 0.0;
        const pillow = Math.sin(((u * 4) % 1) * Math.PI) * Math.sin(((v * 4) % 1) * Math.PI) * 0.16;
        const micro = Math.sin(u * 85 + v * 58) * 0.05 + Math.cos(u * 115 - v * 98) * 0.04;
        hG[y * G + x] = Math.max(0, Math.min(1, crease * 0.46 + v1 * 0.22 + pillow + quilt + micro + 0.18));
      }
    }

    // 3. Multi-Junction Photovoltaic Solar Array (1024x1024: 12x24 cells, fine silver fingers, corner tabs)
    const cS = document.createElement('canvas'); cS.width = cS.height = S;
    const ctxS = cS.getContext('2d');
    const hS = new Float32Array(S * S); hS.fill(0.75);
    ctxS.fillStyle = 'rgb(115,0,0)'; ctxS.fillRect(0, 0, S, S);
    const sCols = 12, sRows = 24, cw = S / sCols, ch = S / sRows;
    for (let ry = 0; ry < sRows; ry++) {
      for (let rx = 0; rx < sCols; rx++) {
        const px = rx * cw, py = ry * ch;
        const shade = Math.round(86 + rng() * 148);
        ctxS.fillStyle = `rgb(${shade}, 0, 0)`;
        ctxS.fillRect(px + 2, py + 2, cw - 4, ch - 4);
        // Micro-collector silver grid lines
        ctxS.fillStyle = 'rgb(165, 0, 148)';
        for (let fy = py + 5; fy < py + ch - 4; fy += 5) ctxS.fillRect(px + 3, fy, cw - 6, 1);
        // Dual vertical busbars
        ctxS.fillStyle = 'rgb(188, 0, 240)';
        ctxS.fillRect(px + cw * 0.28, py + 2, 2.2, ch - 4);
        ctxS.fillRect(px + cw * 0.72, py + 2, 2.2, ch - 4);
        // Diagonal silver cell-interconnect corners
        ctxS.fillStyle = 'rgb(200, 100, 220)';
        ctxS.fillRect(px + 2, py + 2, 5, 5);
        ctxS.fillRect(px + cw - 7, py + ch - 7, 5, 5);
        // Cell gap
        ctxS.strokeStyle = 'rgb(18, 250, 0)'; ctxS.lineWidth = 3;
        ctxS.strokeRect(px + 1, py + 1, cw - 2, ch - 2);
        // Rigid module hinge rib
        if (ry % 6 === 0) {
          ctxS.fillStyle = 'rgb(24, 255, 95)';
          ctxS.fillRect(px, py - 2, cw, 4.5);
        }
        const y0 = Math.floor(py), y1 = Math.min(S, Math.ceil(py + ch));
        const x0 = Math.floor(px), x1 = Math.min(S, Math.ceil(px + cw));
        for (let y = y0; y < y1; y++) {
          const rowOff = y * S;
          const dy = Math.min(y - py, py + ch - 1 - y);
          for (let x = x0; x < x1; x++) {
            const dx = Math.min(x - px, px + cw - 1 - x);
            hS[rowOff + x] = Math.min(dx, dy) < 2.2 ? 0.14 : 0.82;
          }
        }
      }
    }

    // 4. Brushed Titanium / Gunmetal Whipple Armor Plating (1024x1024: CNC grain, chamfered seams, countersunk hex bolts)
    const cA = document.createElement('canvas'); cA.width = cA.height = S;
    const ctxA = cA.getContext('2d');
    const hA = new Float32Array(S * S); hA.fill(0.58);
    ctxA.fillStyle = '#aeb6c0'; ctxA.fillRect(0, 0, S, S);
    for (let i = 0; i < 1600; i++) {
      const y = rng() * S, lum = Math.round(138 + rng() * 88);
      ctxA.fillStyle = `rgba(${lum},${lum + 2},${lum + 6},0.20)`;
      ctxA.fillRect(0, y, S, 1 + rng() * 1.6);
    }
    const ac = 4, ar = 4, aw = S / ac, ah = S / ar;
    for (let ry = 0; ry < ar; ry++) {
      for (let rx = 0; rx < ac; rx++) {
        const px = rx * aw, py = ry * ah;
        // Subtle panel shade difference
        ctxA.fillStyle = (rx + ry) % 2 ? 'rgba(255,255,255,0.03)' : 'rgba(18,24,32,0.04)';
        ctxA.fillRect(px + 4, py + 4, aw - 8, ah - 8);
        ctxA.strokeStyle = 'rgba(18,24,34,0.82)'; ctxA.lineWidth = 4;
        ctxA.strokeRect(px + 2, py + 2, aw - 4, ah - 4);
        ctxA.strokeStyle = 'rgba(220,234,246,0.34)'; ctxA.lineWidth = 1.6;
        ctxA.strokeRect(px + 6, py + 6, aw - 12, ah - 12);
        // Countersunk hex bolt clusters
        for (const [bx, by] of [[18,18],[aw-18,18],[18,ah-18],[aw-18,ah-18],[aw*0.5,18],[aw*0.5,ah-18]]) {
          ctxA.fillStyle = 'rgba(34,42,54,0.88)';
          ctxA.beginPath(); ctxA.arc(px + bx, py + by, 4.2, 0, Math.PI * 2); ctxA.fill();
          ctxA.fillStyle = 'rgba(195,208,224,0.45)';
          ctxA.beginPath(); ctxA.arc(px + bx - 1, py + by - 1, 1.4, 0, Math.PI * 2); ctxA.fill();
          hA[Math.round(py + by) * S + Math.round(px + bx)] = 0.96;
        }
        for (let y = py; y < py + ah; y++) {
          const dy = Math.min(y - py, py + ah - 1 - y);
          const rowOff = y * S;
          for (let x = px; x < px + aw; x++) {
            const dx = Math.min(x - px, px + aw - 1 - x);
            const edge = Math.min(dx, dy);
            hA[rowOff + x] = edge < 2.5 ? 0.1 : edge < 8 ? 0.45 : 0.65 + (rng() - 0.5) * 0.06;
          }
        }
      }
    }

    // 5. Corrugated Liquid-Ammonia Thermal Radiator Loops (512x512)
    const hR = new Float32Array(G * G);
    for (let y = 0; y < G; y++) {
      for (let x = 0; x < G; x++) {
        const rib = Math.sin((x / G) * Math.PI * 2 * 28) * 0.5 + 0.5;
        const header = (y < 20 || y > G - 20 || Math.abs(y - G * 0.5) < 10) ? 0.90 : 0.0;
        hR[y * G + x] = Math.max(header, 0.24 + rib * 0.62);
      }
    }

    return {
      hullAlb: uploadTex(cH),
      hullNorm: uploadTex(heightToNormal(hH, S, S, 3.0), true),
      goldNorm: uploadTex(heightToNormal(hG, G, G, 4.0), true),
      solarAlb: uploadTex(cS),
      solarNorm: uploadTex(heightToNormal(hS, S, S, 2.8), true),
      armorAlb: uploadTex(cA),
      armorNorm: uploadTex(heightToNormal(hA, S, S, 3.2), true),
      radNorm: uploadTex(heightToNormal(hR, G, G, 3.6), true)
    };
  }
  const TEX = generatePBRTextures();
  const locPlanet = {
    uModel: gl.getUniformLocation(progPlanet, 'uModel'),
    uVP: gl.getUniformLocation(progPlanet, 'uVP'),
    uCamPos: gl.getUniformLocation(progPlanet, 'uCamPos'),
    uSunDir: gl.getUniformLocation(progPlanet, 'uSunDir'),
    uScroll: gl.getUniformLocation(progPlanet, 'uScroll'),
    uTime: gl.getUniformLocation(progPlanet, 'uTime'),
    uOrbitMode: gl.getUniformLocation(progPlanet, 'uOrbitMode')
  };
  const locAtmo = {
    uModel: gl.getUniformLocation(progAtmo, 'uModel'),
    uVP: gl.getUniformLocation(progAtmo, 'uVP'),
    uCamPos: gl.getUniformLocation(progAtmo, 'uCamPos'),
    uSunDir: gl.getUniformLocation(progAtmo, 'uSunDir'),
    uLimbColor: gl.getUniformLocation(progAtmo, 'uLimbColor')
  };
  const locFX = {
    uModel: gl.getUniformLocation(progFX, 'uModel'),
    uVP: gl.getUniformLocation(progFX, 'uVP'),
    uColor: gl.getUniformLocation(progFX, 'uColor'),
    uAlpha: gl.getUniformLocation(progFX, 'uAlpha'),
    uFxMode: gl.getUniformLocation(progFX, 'uFxMode'),
    uCamPos: gl.getUniformLocation(progFX, 'uCamPos')
  };
  const locStar = {
    uVP: gl.getUniformLocation(progStar, 'uVP'),
    uCamPos: gl.getUniformLocation(progStar, 'uCamPos')
  };

  /* ================================================================
   * 5. PROCEDURAL 3D GEOMETRY PRIMITIVES
   * ================================================================ */
  function createVAO(pos, norm, uv, idx) {
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const buf = (loc, arr, size) => {
      const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(arr), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
    };
    buf(0, pos, 3); buf(1, norm, 3); buf(2, uv, 2);
    const ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
    gl.bindVertexArray(null);
    return { vao, count: idx.length };
  }

  function makeBox() {
    const P = [], N = [], U = [], I = [];
    const faces = [
      [[0.5,-0.5,-0.5],[0.5,0.5,-0.5],[0.5,0.5,0.5],[0.5,-0.5,0.5], [1,0,0]],
      [[-0.5,-0.5,0.5],[-0.5,0.5,0.5],[-0.5,0.5,-0.5],[-0.5,-0.5,-0.5], [-1,0,0]],
      [[-0.5,0.5,-0.5],[-0.5,0.5,0.5],[0.5,0.5,0.5],[0.5,0.5,-0.5], [0,1,0]],
      [[-0.5,-0.5,0.5],[-0.5,-0.5,-0.5],[0.5,-0.5,-0.5],[0.5,-0.5,0.5], [0,-1,0]],
      [[-0.5,-0.5,0.5],[0.5,-0.5,0.5],[0.5,0.5,0.5],[-0.5,0.5,0.5], [0,0,1]],
      [[0.5,-0.5,-0.5],[-0.5,-0.5,-0.5],[-0.5,0.5,-0.5],[0.5,0.5,-0.5], [0,0,-1]]
    ];
    faces.forEach((f, fi) => {
      const base = fi * 4;
      for (let i = 0; i < 4; i++) { P.push(...f[i]); N.push(...f[4]); }
      U.push(0,0, 1,0, 1,1, 0,1);
      I.push(base, base+1, base+2, base, base+2, base+3);
    });
    return createVAO(P, N, U, I);
  }

  function makeCylX(segs = 20, rTop = 0.5, rBot = 0.5) {
    const P = [], N = [], U = [], I = [];
    // Side
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const cy = Math.cos(a), sz = Math.sin(a);
      P.push(-0.5, cy * rBot, sz * rBot);
      N.push(0, cy, sz);
      U.push(0, i / segs);
      P.push(0.5, cy * rTop, sz * rTop);
      N.push(0, cy, sz);
      U.push(1, i / segs);
    }
    for (let i = 0; i < segs; i++) {
      const b = i * 2;
      I.push(b, b+3, b+1, b, b+2, b+3);
    }
    // Endcaps (outward CCW winding matching nx)
    const addCap = (x, r, nx) => {
      const center = P.length / 3;
      P.push(x, 0, 0); N.push(nx, 0, 0); U.push(0.5, 0.5);
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        P.push(x, Math.cos(a) * r, Math.sin(a) * r);
        N.push(nx, 0, 0);
        U.push(0.5 + Math.cos(a)*0.5, 0.5 + Math.sin(a)*0.5);
      }
      for (let i = 0; i < segs; i++) {
        if (nx > 0) I.push(center, center + 1 + i, center + 1 + i + 1);
        else I.push(center, center + 1 + i + 1, center + 1 + i);
      }
    };
    if (rBot > 0.001) addCap(-0.5, rBot, -1);
    if (rTop > 0.001) addCap(0.5, rTop, 1);
    return createVAO(P, N, U, I);
  }

  function makeSphere(lat = 20, lon = 28) {
    const P = [], N = [], U = [], I = [];
    for (let y = 0; y <= lat; y++) {
      const v = y / lat, th = v * Math.PI;
      const st = Math.sin(th), ct = Math.cos(th);
      for (let x = 0; x <= lon; x++) {
        const u = x / lon, ph = u * Math.PI * 2;
        const nx = Math.cos(ph) * st, ny = ct, nz = Math.sin(ph) * st;
        P.push(nx, ny, nz); N.push(nx, ny, nz); U.push(u, v);
      }
    }
    for (let y = 0; y < lat; y++) {
      for (let x = 0; x < lon; x++) {
        const a = y * (lon + 1) + x, b = a + lon + 1;
        I.push(a, a+1, b, a+1, b+1, b);
      }
    }
    return createVAO(P, N, U, I);
  }

  function makeQuad() {
    const P = [-0.5,-0.5,0, 0.5,-0.5,0, 0.5,0.5,0, -0.5,0.5,0];
    const N = [0,0,1, 0,0,1, 0,0,1, 0,0,1];
    const U = [0,0, 1,0, 1,1, 0,1];
    const I = [0,1,2, 0,2,3];
    return createVAO(P, N, U, I);
  }

  function makeTorusX(majorSegs = 28, minorSegs = 12, R = 0.5, r = 0.08) {
    const P = [], N = [], U = [], I = [];
    for (let i = 0; i <= majorSegs; i++) {
      const u = i / majorSegs, a = u * Math.PI * 2;
      const ca = Math.cos(a), sa = Math.sin(a);
      for (let j = 0; j <= minorSegs; j++) {
        const v = j / minorSegs, b = v * Math.PI * 2;
        const cb = Math.cos(b), sb = Math.sin(b);
        const px = sb * r, py = (R + cb * r) * ca, pz = (R + cb * r) * sa;
        const nx = sb, ny = cb * ca, nz = cb * sa;
        P.push(px, py, pz); N.push(nx, ny, nz); U.push(u * 2, v);
      }
    }
    const stride = minorSegs + 1;
    for (let i = 0; i < majorSegs; i++) for (let j = 0; j < minorSegs; j++) {
      const a = i * stride + j, b = a + stride;
      I.push(a, b, b + 1, a, b + 1, a + 1);
    }
    return createVAO(P, N, U, I);
  }

  function makeBellNozzle(segs = 20) {
    // Authentic De Laval rocket nozzle extending along -X (double-sided for exterior & throat!)
    const profile = [
      [0.35, 0.24], [0.15, 0.16], [-0.08, 0.28], [-0.30, 0.42], [-0.50, 0.50]
    ];
    const P = [], N = [], U = [], I = [];
    for (let p = 0; p < profile.length; p++) {
      const [px, r] = profile[p];
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        const cy = Math.cos(a), sz = Math.sin(a);
        P.push(px, cy * r, sz * r);
        N.push(-0.28, cy * 0.96, sz * 0.96);
        U.push(p / (profile.length - 1), i / segs);
      }
    }
    const st = segs + 1;
    for (let p = 0; p < profile.length - 1; p++) for (let i = 0; i < segs; i++) {
      const a = p * st + i, b = a + st;
      I.push(a, b + 1, a + 1, a, b, b + 1);
      I.push(a, a + 1, b + 1, a, b + 1, b);
    }
    return createVAO(P, N, U, I);
  }

  function makeDish(segs = 24, rings = 6) {
    // Concave parabolic high-gain communications dish facing +Y (double-sided for clean underside!)
    const P = [], N = [], U = [], I = [];
    for (let ri = 0; ri <= rings; ri++) {
      const t = ri / rings;
      const r = t * 0.5;
      const y = t * t * 0.26;
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        const cx = Math.cos(a), cz = Math.sin(a);
        P.push(cx * r, y, cz * r);
        const ny = 1, nx = -cx * t * 0.9, nz = -cz * t * 0.9;
        const nl = Math.hypot(nx, ny, nz);
        N.push(nx / nl, ny / nl, nz / nl);
        U.push(0.5 + cx * r, 0.5 + cz * r);
      }
    }
    const st = segs + 1;
    for (let ri = 0; ri < rings; ri++) for (let i = 0; i < segs; i++) {
      const a = ri * st + i, b = a + st;
      // Front concave surface + underside convex surface
      I.push(a, b + 1, b, a, a + 1, b + 1);
      I.push(a, b, b + 1, a, b + 1, a + 1);
    }
    return createVAO(P, N, U, I);
  }

  // Faceted chamfered stealth naval turret cupola (matches pasted.png sloped armored silhouette!)
  function makeStealthCupola(botScale = 1.0, topScale = 0.64, h = 1.0) {
    const P = [], N = [], U = [], I = [];
    // 8-point octagonal planform (CCW viewed from +Y? auto-verified per triangle!)
    const ring = (xF, xM1, xM2, xR, zF, zW, zR, y) => [
      [ xF, y, -zF], [ xM1, y, -zW], [ xM2, y, -zW], [ xR, y, -zR],
      [ xR, y,  zR], [ xM2, y,  zW], [ xM1, y,  zW], [ xF, y,  zF]
    ];
    const B = ring(0.62*botScale, 0.30*botScale, -0.34*botScale, -0.64*botScale, 0.28*botScale, 0.54*botScale, 0.36*botScale, 0);
    const T = ring(0.42*topScale, 0.22*topScale, -0.38*topScale, -0.60*topScale, 0.24*topScale, 0.46*topScale, 0.30*topScale, h);
    const pushTri = (a, b, c) => {
      const ux=b[0]-a[0], uy=b[1]-a[1], uz=b[2]-a[2];
      const vx=c[0]-a[0], vy=c[1]-a[1], vz=c[2]-a[2];
      let nx = uy*vz - uz*vy, ny = uz*vx - ux*vz, nz = ux*vy - uy*vx;
      const nl = Math.hypot(nx, ny, nz) || 1;
      nx/=nl; ny/=nl; nz/=nl;
      const cx=(a[0]+b[0]+c[0])/3, cy=(a[1]+b[1]+c[1])/3 - h*0.25, cz=(a[2]+b[2]+c[2])/3;
      if (nx*cx + ny*cy + nz*cz < 0) { const t = b; b = c; c = t; nx=-nx; ny=-ny; nz=-nz; }
      const base = P.length / 3;
      for (const v of [a, b, c]) {
        P.push(v[0], v[1], v[2]);
        N.push(nx, ny, nz);
        // Planar projection UV choosing dominant normal axis so riveted seams look crisp!
        if (Math.abs(ny) > 0.65) U.push(v[0]*0.8 + 0.5, v[2]*0.8 + 0.5);
        else if (Math.abs(nx) > 0.65) U.push(v[2]*0.8 + 0.5, v[1]*0.7);
        else U.push(v[0]*0.8 + 0.5, v[1]*0.7);
      }
      I.push(base, base + 1, base + 2);
    };
    const n = B.length;
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      pushTri(B[i], B[j], T[j]);
      pushTri(B[i], T[j], T[i]);
    }
    const topC = [0, h + 0.03, 0];
    const botC = [0, 0, 0];
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      pushTri(topC, T[i], T[j]);
      pushTri(botC, B[j], B[i]);
    }
    return createVAO(P, N, U, I);
  }

  const meshBox = makeBox();
  const meshCyl = makeCylX(36, 0.5, 0.5);
  const meshTaper = makeCylX(36, 0.36, 0.52);
  const meshOcta = makeCylX(8, 0.5, 0.5);
  const meshCone = makeCylX(20, 0.02, 0.5);
  const meshRing = makeTorusX(32, 12, 0.5, 0.065);
  const meshNozzle = makeBellNozzle(20);
  const meshDish = makeDish(24, 6);
  const meshCupola = makeStealthCupola(1.0, 0.66, 1.0);
  const meshSphere = makeSphere(26, 40);
  const meshHiSphere = makeSphere(48, 72);
  const meshQuad = makeQuad();

  // Starfield VAO
  function createStars() {
    const count = 950;
    const dirs = new Float32Array(count * 3);
    const cols = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      let x = Math.random()*2-1, y = Math.random()*2-1, z = Math.random()*2-1;
      const l = Math.hypot(x, y, z) || 1;
      dirs[i*3] = x/l; dirs[i*3+1] = y/l; dirs[i*3+2] = z/l;
      const t = Math.random();
      const b = 0.5 + Math.random() * 0.5;
      cols[i*3]   = (t < 0.2 ? 1.0 : t < 0.4 ? 0.78 : 0.94) * b;
      cols[i*3+1] = (t < 0.2 ? 0.85 : t < 0.4 ? 0.88 : 0.96) * b;
      cols[i*3+2] = (t < 0.2 ? 0.72 : 1.0) * b;
      sizes[i] = Math.random() < 0.9 ? (1.2 + Math.random() * 1.4) : (2.4 + Math.random() * 1.2);
    }
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const mk = (loc, data, sz) => {
      const bf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bf);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, sz, gl.FLOAT, false, 0, 0);
    };
    mk(0, dirs, 3); mk(1, cols, 3); mk(2, sizes, 1);
    gl.bindVertexArray(null);
    return { vao, count };
  }
  const stars = createStars();

  /* ================================================================
   * 6. DRAW HELPER & 3D MODULAR SPACE STATION ASSEMBLY
   * ================================================================ */
  const tmpA = m4.create(), tmpB = m4.create(), tmpN = new Float32Array(9);
  const vpMat = m4.create(), projMat = m4.create(), viewMat = m4.create(), invVP = m4.create();
  let curCamPos = [0, 0, 0];
  let curBounce = [0.18, 0.38, 0.68];
  let curSunDir = [0.68, 0.42, -0.58];

  function drawPBRPart(parentMat, mesh, tx, ty, tz, rx, ry, rz, sx, sy, sz, matType, albedo, accent, metal, rough, heat = 0, dmg = 0, emissive = [0,0,0], uvx = 1, uvy = 1) {
    m4.fromTRS(tmpB, tx, ty, tz, rx, ry, rz, sx, sy, sz);
    m4.mul(tmpA, parentMat, tmpB);
    m4.normalMat3(tmpN, tmpA);
    gl.uniformMatrix4fv(locPBR.uModel, false, tmpA);
    gl.uniformMatrix3fv(locPBR.uNormalMat, false, tmpN);
    gl.uniform2f(locPBR.uUVScale, uvx, uvy);
    gl.uniform3fv(locPBR.uAlbedo, albedo);
    gl.uniform3fv(locPBR.uAccent, accent);
    gl.uniform1f(locPBR.uMetal, metal);
    gl.uniform1f(locPBR.uRough, rough);
    gl.uniform1f(locPBR.uHeat, heat);
    gl.uniform1f(locPBR.uDmg, dmg);
    gl.uniform1i(locPBR.uMatType, matType);
    gl.uniform3fv(locPBR.uEmissive, emissive);
    gl.bindVertexArray(mesh.vao);
    gl.drawElements(gl.TRIANGLES, mesh.count, gl.UNSIGNED_SHORT, 0);
  }

  function bindPBRTextures() {
    const binds = [
      [0, TEX.hullAlb, locPBR.uTexHullAlb],
      [1, TEX.hullNorm, locPBR.uTexHullNorm],
      [2, TEX.goldNorm, locPBR.uTexGoldNorm],
      [3, TEX.solarAlb, locPBR.uTexSolarAlb],
      [4, TEX.solarNorm, locPBR.uTexSolarNorm],
      [5, TEX.armorAlb, locPBR.uTexArmorAlb],
      [6, TEX.armorNorm, locPBR.uTexArmorNorm],
      [7, TEX.radNorm, locPBR.uTexRadNorm]
    ];
    for (const [unit, tex, loc] of binds) {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.uniform1i(loc, unit);
    }
  }

  function drawStrut(P, x1, y1, z1, x2, y2, z2, th, col) {
    const dx = x2 - x1, dy = y2 - y1, dz = z2 - z1;
    const len = Math.hypot(dx, dy, dz);
    if (len < 0.1) return;
    const yaw = Math.atan2(dz, dx);
    const hLen = Math.hypot(dx, dz);
    const pitch = Math.atan2(dy, hLen);
    drawPBRPart(P, meshBox, (x1+x2)*0.5, (y1+y2)*0.5, (z1+z2)*0.5, 0, -yaw, pitch, len, th, th, 1, col, col, 0.88, 0.34, 0, 0, [0,0,0], len * 0.12, 0.4);
  }

  function drawTruss3D(P, z1, z2, x, y, w, col) {
    const len = Math.abs(z2 - z1);
    const cz = (z1 + z2) * 0.5;
    const hw = w * 0.48;
    // 4 main titanium longerons
    for (const dx of [-hw, hw]) {
      for (const dy of [-hw, hw]) {
        drawPBRPart(P, meshBox, x + dx, y + dy, cz, 0, 0, 0, 0.58, 0.58, len, 1, col, col, 0.88, 0.32, 0, 0, [0,0,0], 0.4, len * 0.08);
      }
    }
    // Bulkhead bays + authentic alternating diagonal X-bracing!
    const steps = Math.max(4, Math.round(len / 8.5));
    for (let i = 0; i <= steps; i++) {
      const zi = z1 + ((z2 - z1) * i) / steps;
      drawPBRPart(P, meshBox, x, y + hw, zi, 0, 0, 0, w, 0.42, 0.42, 1, col, col, 0.88, 0.34);
      drawPBRPart(P, meshBox, x, y - hw, zi, 0, 0, 0, w, 0.42, 0.42, 1, col, col, 0.88, 0.34);
      drawPBRPart(P, meshBox, x + hw, y, zi, 0, 0, 0, 0.42, w, 0.42, 1, col, col, 0.88, 0.34);
      drawPBRPart(P, meshBox, x - hw, y, zi, 0, 0, 0, 0.42, w, 0.42, 1, col, col, 0.88, 0.34);
      if (i < steps) {
        const zn = z1 + ((z2 - z1) * (i + 1)) / steps;
        const flip = i % 2 === 0;
        drawStrut(P, x - hw, y + hw, flip ? zi : zn, x + hw, y + hw, flip ? zn : zi, 0.28, col);
        drawStrut(P, x - hw, y - hw, flip ? zn : zi, x + hw, y - hw, flip ? zi : zn, 0.28, col);
        drawStrut(P, x + hw, y - hw, flip ? zi : zn, x + hw, y + hw, flip ? zn : zi, 0.28, col);
        drawStrut(P, x - hw, y - hw, flip ? zn : zi, x - hw, y + hw, flip ? zi : zn, 0.28, col);
      }
    }
    // Central power/coolant umbilical conduit running inside truss
    drawPBRPart(P, meshCyl, x, y, cz, 0, Math.PI * 0.5, 0, len * 0.96, 0.9, 0.9, 5, [0.36, 0.40, 0.45], col, 0.8, 0.4);
  }

  function drawModuleFlanges(P, x, y, z, len, diam, ringCol, goldCol, count = 4) {
    const dense = Math.max(count, 3);
    for (let i = 0; i <= dense; i++) {
      const ox = x - len * 0.46 + (len * 0.92 * i) / dense;
      const isEnd = i === 0 || i === dense;
      drawPBRPart(
        P, meshCyl, ox, y, z, 0, 0, 0,
        isEnd ? 0.95 : 0.48,
        diam * (isEnd ? 1.032 : 1.022),
        diam * (isEnd ? 1.032 : 1.022),
        0,
        isEnd ? [0.64, 0.68, 0.74] : [0.74, 0.78, 0.82],
        goldCol, 0.34, 0.34, 0, 0, [0,0,0], 0.25, 1.0
      );
      if (!isEnd && i < dense) {
        const oxMid = ox + (len * 0.46) / dense;
        drawPBRPart(
          P, meshCyl, oxMid, y, z, 0, 0, 0,
          0.26, diam * 1.014, diam * 1.014,
          0, [0.80, 0.83, 0.87], goldCol, 0.28, 0.36, 0, 0, [0,0,0], 0.2, 1.0
        );
      }
    }
  }

  // Multi-ring recessed aerospace docking bulkhead matching pasted.png's bow port!
  function drawDockingPort3D(P, x, y, z, diam, hullCol, goldCol) {
    drawPBRPart(P, meshCyl, x, y, z, 0, 0, 0, 1.5, diam, diam, 1, [0.58, 0.62, 0.68], goldCol, 0.88, 0.30);
    drawPBRPart(P, meshRing, x + 0.55, y, z, 0, 0, 0, 1.1, diam * 0.98, diam * 0.98, 1, hullCol, goldCol, 0.82, 0.32);
    drawPBRPart(P, meshCyl, x + 0.82, y, z, 0, 0, 0, 0.35, diam * 0.78, diam * 0.78, 1, [0.06, 0.08, 0.11], goldCol, 0.50, 0.85);
    drawPBRPart(P, meshRing, x + 0.96, y, z, 0, 0, 0, 0.75, diam * 0.62, diam * 0.62, 1, [0.74, 0.78, 0.84], goldCol, 0.92, 0.24);
    drawPBRPart(P, meshCyl, x + 1.06, y, z, 0, 0, 0, 0.30, diam * 0.38, diam * 0.38, 1, [0.08, 0.10, 0.14], goldCol, 0.55, 0.80);
    drawPBRPart(P, meshRing, x + 1.12, y, z, 0, 0, 0, 0.42, diam * 0.34, diam * 0.34, 1, [0.46, 0.50, 0.56], goldCol, 0.90, 0.28);
    // 6 radial mechanical docking latch lugs
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      drawPBRPart(P, meshBox, x + 0.95, y + Math.sin(a) * diam * 0.39, z + Math.cos(a) * diam * 0.39, a, 0, 0, 0.55, 0.52, diam * 0.14, 1, [0.68, 0.72, 0.78], goldCol, 0.90, 0.26);
    }
  }

  // Anchored EVA handrail with bolted stanchion posts embedding solidly into pressurized hull cylinders
  function drawHandrail(P, x, y, z, len, goldCol, dropY = 0, dropZ = 0, posts = 4) {
    drawPBRPart(P, meshBox, x, y, z, 0, 0, 0, len, 0.26, 0.26, 2, goldCol, goldCol, 0.94, 0.24);
    for (let i = 0; i < posts; i++) {
      const px = x - len * 0.44 + (len * 0.88 * i) / Math.max(1, posts - 1);
      drawStrut(P, px, y, z, px, y + dropY, z + dropZ, 0.32, [0.46, 0.50, 0.56]);
    }
  }

  function drawRCSQuad(P, x, y, z, col, anchorY = y, anchorZ = z) {
    if (Math.hypot(anchorY - y, anchorZ - z) > 0.2) {
      drawStrut(P, x, y, z, x, anchorY, anchorZ, 1.35, [0.46, 0.50, 0.56]);
    }
    drawPBRPart(P, meshBox, x, y, z, 0, 0, 0, 2.2, 1.8, 2.2, 1, [0.34, 0.38, 0.44], col, 0.82, 0.34);
    drawPBRPart(P, meshNozzle, x - 0.8, y + 1.0, z, 0, 0, -Math.PI*0.5, 1.1, 0.85, 0.85, 1, [0.22,0.24,0.28], col, 0.88, 0.28);
    drawPBRPart(P, meshNozzle, x - 0.8, y - 1.0, z, 0, 0,  Math.PI*0.5, 1.1, 0.85, 0.85, 1, [0.22,0.24,0.28], col, 0.88, 0.28);
    drawPBRPart(P, meshNozzle, x, y, z + 1.2, 0,  Math.PI*0.5, 0, 1.1, 0.85, 0.85, 1, [0.22,0.24,0.28], col, 0.88, 0.28);
    drawPBRPart(P, meshNozzle, x, y, z - 1.2, 0, -Math.PI*0.5, 0, 1.1, 0.85, 0.85, 1, [0.22,0.24,0.28], col, 0.88, 0.28);
  }

  function drawDishAntenna(P, x, y, z, radius, yaw, tilt, hullCol, goldCol, mastDeep = 2.0) {
    const D = m4.create(), L = m4.create();
    m4.fromTRS(L, x, y, z, 0, -yaw, 0, 1, 1, 1);
    m4.mul(D, P, L);
    // Solid bolted base flange + extended mast penetrating deeply into hull/truss mount
    const mLen = 4.4 + mastDeep;
    drawPBRPart(D, meshCyl, 0, 0.15, 0, 0, 0, Math.PI * 0.5, 0.85, 2.3, 2.3, 1, [0.46, 0.50, 0.56], goldCol, 0.86, 0.30);
    drawPBRPart(D, meshCyl, 0, 2.2 - mastDeep * 0.5, 0, 0, 0, Math.PI * 0.5, mLen, 0.88, 0.88, 1, [0.72, 0.76, 0.82], goldCol, 0.88, 0.28);
    drawPBRPart(D, meshBox, 0, 4.5, 0, 0, 0, 0, 1.8, 1.6, 1.8, 1, [0.34,0.38,0.44], goldCol, 0.86, 0.32);
    const G = m4.create(), GL = m4.create();
    m4.fromTRS(GL, 0, 5.4, 0, tilt, 0, 0, 1, 1, 1);
    m4.mul(G, D, GL);
    drawPBRPart(G, meshDish, 0, 0, 0, 0, 0, 0, radius * 2, radius * 2, radius * 2, 0, hullCol, goldCol, 0.35, 0.28, 0, 0, [0,0,0], 1, 1);
    drawPBRPart(G, meshRing, 0, radius * 0.52, 0, 0, 0, Math.PI * 0.5, 0.72, radius * 2.02, radius * 2.02, 1, [0.76,0.80,0.86], goldCol, 0.88, 0.26);
    drawPBRPart(G, meshCyl, 0, radius * 0.56, 0, 0, 0, Math.PI * 0.5, radius * 1.1, 0.32, 0.32, 1, [0.78,0.82,0.86], goldCol, 0.90, 0.28);
    // Tripod feed-horn struts meeting at gleaming gold feed sphere
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2;
      drawStrut(G, Math.cos(a) * radius * 0.92, radius * 0.50, Math.sin(a) * radius * 0.92, 0, radius * 1.06, 0, 0.16, [0.78,0.82,0.86]);
    }
    drawPBRPart(G, meshSphere, 0, radius * 1.08, 0, 0, 0, 0, 0.88, 0.88, 0.88, 2, goldCol, goldCol, 0.96, 0.20);
  }

  function drawSolarWing3D(P, x, y, z, spanX, widthZ, tiltX, cellCol, busCol, goldCol, dmg) {
    // Center deployment mast & gleaming gold SARJ rotary collar
    drawPBRPart(P, meshCyl, x, y, z, 0, Math.PI * 0.5, 0, widthZ * 1.16, 0.85, 0.85, 1, [0.78, 0.82, 0.86], busCol, 0.88, 0.28);
    drawPBRPart(P, meshCyl, x, y, z, 0, Math.PI * 0.5, 0, 3.0, 2.9, 2.9, 2, goldCol, goldCol, 0.96, 0.20, 0, 0, [0,0,0], 1.5, 1.5);
    drawPBRPart(P, meshRing, x, y, z, 0, Math.PI * 0.5, 0, 1.6, 3.4, 3.4, 1, [0.34,0.38,0.44], goldCol, 0.86, 0.30);

    const drawSide = (dir) => {
      if (dmg > 0.7 && dir > 0) {
        drawPBRPart(P, meshBox, x + dir * spanX * 0.14, y, z, tiltX, 0, 0, spanX * 0.22, 0.34, widthZ * 0.72, 1, [0.22,0.24,0.28], busCol, 0.65, 0.62);
        return;
      }
      const len = spanX * 0.48;
      const cx = x + dir * (len * 0.5 + 1.8);
      // Center mast backbone strip dividing twin flexible sapphire blankets
      drawPBRPart(P, meshBox, cx, y, z, tiltX, 0, 0, len + 1.2, 0.56, 0.68, 1, [0.80,0.84,0.88], busCol, 0.90, 0.26);
      // High-contrast deep royal sapphire / amber solar blanket
      drawPBRPart(P, meshBox, cx, y, z, tiltX, 0, 0, len, 0.30, widthZ, 3, cellCol, busCol, 0.34, 0.14, 0, dmg, [0,0,0], Math.max(1.5, len / 10), Math.max(1, widthZ / 7.5));
      // Cross spreader ribs echoing crisp segmented panels in pasted.png
      for (const f of [0.33, 0.66]) {
        drawPBRPart(P, meshBox, x + dir * (len * f + 1.8), y, z, tiltX, 0, 0, 0.36, 0.48, widthZ * 1.04, 1, [0.78,0.82,0.88], busCol, 0.88, 0.28);
      }
      // Edge tension frames (matching right-handed +X rotation sign: y' = -z*sin(tiltX))
      for (const sgn of [-1, 1]) {
        const ez = z + sgn * Math.cos(tiltX) * widthZ * 0.52;
        const ey = y - sgn * Math.sin(tiltX) * widthZ * 0.52;
        drawPBRPart(P, meshBox, cx, ey, ez, tiltX, 0, 0, len + 1.0, 0.54, 0.48, 2, goldCol, busCol, 0.92, 0.26);
      }
      const endX = x + dir * (len + 2.2);
      drawPBRPart(P, meshBox, endX, y, z, tiltX, 0, 0, 0.95, 0.66, widthZ * 1.14, 2, goldCol, goldCol, 0.95, 0.22);
      drawPBRPart(P, meshBox, x + dir * 2.0, y, z, tiltX, 0, 0, 1.0, 0.72, widthZ * 1.10, 1, [0.38,0.42,0.48], goldCol, 0.86, 0.30);
    };
    drawSide(-1);
    drawSide(1);
  }

  function drawMissilePod3D(P, x, y, z, missileId, stripeCol, goldCol, podScale = 0.62, hullCol = [0.78, 0.80, 0.83]) {
    // Wide deep solid circular barbette embedding flush into curved lateral lab hulls or truss saddles
    drawPBRPart(P, meshCyl, x, y - 1.65, z, 0, 0, Math.PI * 0.5, 3.8, 9.8 * podScale, 9.8 * podScale, 1, [0.34, 0.38, 0.44], hullCol, 0.86, 0.30);
    drawPBRPart(P, meshCyl, x, y - 0.16, z, 0, 0, Math.PI * 0.5, 0.52, 10.4 * podScale, 10.4 * podScale, 1, [0.58, 0.62, 0.68], goldCol, 0.88, 0.28);
    const PM = m4.create(), T1 = m4.create(), T2 = m4.create();
    m4.fromTRS(T1, x, y, z, 0, 0, 0, podScale, podScale, podScale);
    m4.fromTRS(T2, -x, -y, -z, 0, 0, 0, 1, 1, 1);
    m4.mul(PM, T1, T2);
    m4.mul(PM, P, PM);
    P = PM;
    const py = y - 0.2;
    // Matching octagonal steel base plinth bridging circular barbette cleanly to cupola corners
    drawPBRPart(P, meshCupola, x - (missileId === 'torpedo' ? 1.0 : 0), py - 0.58, z, 0, 0, 0, 10.5, 0.72, 9.2, 1, [0.46, 0.50, 0.56], hullCol, 0.86, 0.32);
    const gunmetal = [0.22, 0.25, 0.30];
    const darkBore = [0.045, 0.055, 0.075];
    const steelRim = [0.58, 0.62, 0.68];
    const ti = [0.74, 0.78, 0.83];

    if (missileId === 'torpedo') {
      // === LOW-PROFILE HULL-GRAY ARMORED TORPEDO BAY WITH EXPOSED HEAVY ORDNANCE ===
      // Sleek tapered dorsal fairing cupola shrouding rear motor section
      drawPBRPart(P, meshCupola, x - 1.4, py - 0.2, z, 0, 0, 0, 8.8, 3.6, 8.0, 0, hullCol, stripeCol, 0.26, 0.34, 0, 0, [0,0,0], 0.52, 0.52);
      drawPBRPart(P, meshBox, x - 1.6, py + 3.45, z, 0, 0, 0, 4.6, 0.22, 4.2, 1, steelRim, goldCol, 0.86, 0.30);
      // Forward recessed launch collar cradling the exposed torpedo nose
      for (const sgn of [-1, 1]) {
        drawPBRPart(P, meshBox, x + 2.8, py + 0.5, z + sgn * 2.55, 0, 0, 0, 6.2, 0.85, 0.62, 1, steelRim, goldCol, 0.88, 0.28);
      }
      drawPBRPart(P, meshCyl, x + 1.8, py + 0.85, z, 0, 0, 0, 7.6, 3.45, 3.45, 0, [0.84, 0.86, 0.90], stripeCol, 0.34, 0.30, 0, 0, [0,0,0], 0.8, 0.8);
      drawPBRPart(P, meshCyl, x + 0.8, py + 0.85, z, 0, 0, 0, 1.5, 3.62, 3.62, 2, goldCol, goldCol, 0.95, 0.20);
      drawPBRPart(P, meshCyl, x + 4.3, py + 0.85, z, 0, 0, 0, 0.95, 3.55, 3.55, 6, stripeCol, goldCol, 0.20, 0.34);
      drawPBRPart(P, meshRing, x + 5.3, py + 0.85, z, 0, 0, 0, 0.55, 3.72, 3.72, 1, gunmetal, goldCol, 0.90, 0.26);
      drawPBRPart(P, meshCone, x + 7.4, py + 0.85, z, 0, 0, 0, 3.8, 3.35, 3.35, 1, gunmetal, goldCol, 0.90, 0.24);
      drawPBRPart(P, meshSphere, x + 9.25, py + 0.85, z, 0, 0, 0, 0.56, 0.56, 0.56, 8, [0.06, 0.16, 0.28], goldCol, 0.92, 0.06);
      drawPBRPart(P, meshNozzle, x - 6.8, py + 0.85, z, 0, 0, 0, 2.2, 2.4, 2.4, 1, gunmetal, goldCol, 0.90, 0.28);
      return;
    }

    if (missileId === 'swarm4') {
      // === INTEGRATED STEALTH CUPOLA 2x2 MICRO-MISSILE LAUNCHER ===
      drawPBRPart(P, meshCupola, x, py - 0.1, z, 0, 0, 0, 10.2, 3.85, 9.2, 0, hullCol, stripeCol, 0.26, 0.34, 0, 0, [0,0,0], 0.55, 0.55);
      // Flat machined circular roof hatch & subtle rear vent louver
      drawPBRPart(P, meshCyl, x - 1.1, py + 3.82, z, 0, 0, Math.PI * 0.5, 0.28, 3.1, 3.1, 1, steelRim, goldCol, 0.82, 0.32);
      drawPBRPart(P, meshBox, x - 4.4, py + 1.8, z, 0, 0, 0, 0.65, 1.5, 3.6, 1, gunmetal, goldCol, 0.86, 0.34);
      // Recessed dark front aperture bezel housing 2x2 dark missile tubes
      drawPBRPart(P, meshBox, x + 4.10, py + 1.65, z, 0, 0, 0.62, 1.15, 2.30, 4.25, 1, gunmetal, goldCol, 0.86, 0.32);
      for (const oz of [-1.05, 1.05]) for (const oy of [1.10, 2.15]) {
        drawPBRPart(P, meshRing, x + 4.70, py + oy, z + oz, 0, 0, 0, 0.45, 1.25, 1.25, 1, ti, goldCol, 0.90, 0.26);
        drawPBRPart(P, meshCyl, x + 4.68, py + oy, z + oz, 0, 0, 0, 0.32, 0.96, 0.96, 1, darkBore, darkBore, 0.5, 0.88);
        drawPBRPart(P, meshCone, x + 5.05, py + oy, z + oz, 0, 0, 0, 1.15, 0.72, 0.72, 1, gunmetal, stripeCol, 0.88, 0.26);
      }
      return;
    }

    if (missileId === 'darts2') {
      // === LOW-PROFILE HULL-GRAY STEALTH CUPOLA WITH TWIN KINETIC DART RAILS ===
      drawPBRPart(P, meshCupola, x - 0.8, py - 0.1, z, 0, 0, 0, 9.6, 3.4, 8.6, 0, hullCol, stripeCol, 0.26, 0.34, 0, 0, [0,0,0], 0.52, 0.52);
      drawPBRPart(P, meshCyl, x - 1.4, py + 3.35, z, 0, 0, Math.PI * 0.5, 0.26, 2.8, 2.8, 1, steelRim, goldCol, 0.84, 0.30);
      drawPBRPart(P, meshBox, x + 3.25, py + 1.50, z, 0, 0, 0.755, 1.35, 1.95, 3.65, 1, darkBore, goldCol, 0.72, 0.55);
      for (const sgn of [-1, 1]) {
        const dz = z + sgn * 1.25;
        drawPBRPart(P, meshCyl, x + 4.8, py + 1.55, dz, 0, 0, 0, 7.6, 1.22, 1.22, 1, gunmetal, stripeCol, 0.90, 0.26);
        for (const kx of [4.2, 7.2]) {
          drawPBRPart(P, meshRing, x + kx, py + 1.55, dz, 0, 0, 0, 0.48, 1.52, 1.52, 1, steelRim, goldCol, 0.90, 0.26);
        }
        drawPBRPart(P, meshCone, x + 10.2, py + 1.55, dz, 0, 0, 0, 3.8, 0.76, 0.76, 1, ti, goldCol, 0.94, 0.18);
      }
      return;
    }

    if (missileId === 'cruise_salvo') {
      // === TRIPLE STACKED LONG-RANGE CRUISE MISSILE ARMORED CUPOLA ===
      drawPBRPart(P, meshCupola, x - 0.5, py - 0.1, z, 0, 0, 0, 11.4, 4.1, 10.2, 0, hullCol, stripeCol, 0.26, 0.34, 0, 0, [0,0,0], 0.58, 0.58);
      drawPBRPart(P, meshBox, x - 1.2, py + 3.95, z, 0, 0, 0, 5.4, 0.28, 5.2, 1, steelRim, goldCol, 0.86, 0.30);
      drawPBRPart(P, meshBox, x + 4.35, py + 1.75, z, 0, 0, 0.62, 1.35, 2.55, 5.15, 1, gunmetal, goldCol, 0.86, 0.32);
      for (const oz of [-1.7, 0, 1.7]) {
        drawPBRPart(P, meshCyl, x + 5.8, py + 1.75, z + oz, 0, 0, 0, 3.4, 1.48, 1.48, 1, gunmetal, stripeCol, 0.90, 0.26);
        drawPBRPart(P, meshRing, x + 7.4, py + 1.75, z + oz, 0, 0, 0, 0.45, 1.66, 1.66, 1, steelRim, goldCol, 0.90, 0.24);
        drawPBRPart(P, meshCone, x + 8.3, py + 1.75, z + oz, 0, 0, 0, 2.1, 1.05, 1.05, 6, stripeCol, goldCol, 0.45, 0.28);
      }
      return;
    }

    if (missileId === 'cluster_pod') {
      // === TWIN-CELL HEAVY CLUSTER SUBMUNITION CANISTER BAY ===
      drawPBRPart(P, meshCupola, x - 0.6, py - 0.1, z, 0, 0, 0, 10.8, 4.0, 9.8, 0, hullCol, stripeCol, 0.26, 0.34, 0, 0, [0,0,0], 0.56, 0.56);
      drawPBRPart(P, meshCyl, x - 1.2, py + 3.92, z, 0, 0, Math.PI * 0.5, 0.30, 3.6, 3.6, 1, steelRim, goldCol, 0.84, 0.30);
      drawPBRPart(P, meshBox, x + 4.10, py + 1.75, z, 0, 0, 0.62, 1.25, 2.45, 4.95, 1, darkBore, goldCol, 0.72, 0.52);
      for (const sgn of [-1, 1]) {
        const dz = z + sgn * 1.45;
        drawPBRPart(P, meshCyl, x + 5.7, py + 1.75, dz, 0, 0, 0, 3.6, 2.30, 2.30, 1, gunmetal, goldCol, 0.88, 0.28);
        drawPBRPart(P, meshRing, x + 6.9, py + 1.75, dz, 0, 0, 0, 0.62, 2.48, 2.48, 2, goldCol, goldCol, 0.94, 0.22);
        drawPBRPart(P, meshCyl, x + 7.55, py + 1.75, dz, 0, 0, 0, 0.32, 1.88, 1.88, 1, darkBore, darkBore, 0.5, 0.86);
        for (let k = 0; k < 3; k++) {
          const ka = (k / 3) * Math.PI * 2;
          drawPBRPart(P, meshCone, x + 7.9, py + 1.75 + Math.sin(ka)*0.55, dz + Math.cos(ka)*0.55, 0, 0, 0, 1.45, 0.66, 0.66, 6, stripeCol, goldCol, 0.60, 0.26);
        }
      }
      return;
    }

    // === DEFAULT: INTEGRATED HULL-GRAY STEALTH MISSILE/CANNON CUPOLA (hj_twin — mirrors pasted.png lateral lab turrets!) ===
    drawPBRPart(P, meshCupola, x, py - 0.1, z, 0, 0, 0, 10.4, 3.6, 9.0, 0, hullCol, stripeCol, 0.26, 0.34, 0, 0, [0,0,0], 0.55, 0.55);
    // Subtle circular roof hatch + compact recessed dark mantlet slot
    drawPBRPart(P, meshCyl, x - 0.9, py + 3.55, z, 0, 0, Math.PI * 0.5, 0.26, 3.1, 3.1, 1, steelRim, goldCol, 0.82, 0.32);
    drawPBRPart(P, meshRing, x - 0.9, py + 3.66, z, 0, 0, Math.PI * 0.5, 0.22, 3.3, 3.3, 1, gunmetal, goldCol, 0.84, 0.34);
    drawPBRPart(P, meshBox, x + 4.05, py + 1.55, z, 0, 0, 0.755, 1.40, 2.05, 2.85, 1, darkBore, goldCol, 0.65, 0.65);
    // Thin faction identification trim stripe recessed at rear bustle edge
    drawPBRPart(P, meshBox, x - 4.70, py + 2.20, z, 0, 0, -0.59, 0.55, 0.42, 3.2, 6, stripeCol, goldCol, 0.22, 0.34);
    // Twin sleek gunmetal launch barrels / missile shrouds emerging cleanly from dark mantlet slot
    for (const sgn of [-1, 1]) {
      const dz = z + sgn * 0.98;
      drawPBRPart(P, meshCyl, x + 6.4, py + 1.65, dz, 0, 0, 0, 5.2, 1.48, 1.48, 1, gunmetal, stripeCol, 0.90, 0.26);
      drawPBRPart(P, meshRing, x + 8.9, py + 1.65, dz, 0, 0, 0, 0.52, 1.72, 1.72, 1, steelRim, goldCol, 0.90, 0.24);
      drawPBRPart(P, meshCyl, x + 8.98, py + 1.65, dz, 0, 0, 0, 0.32, 1.12, 1.12, 1, darkBore, darkBore, 0.5, 0.88);
      drawPBRPart(P, meshCone, x + 9.45, py + 1.65, dz, 0, 0, 0, 1.75, 0.92, 0.92, 1, gunmetal, goldCol, 0.90, 0.24);
    }
  }

  function drawTurret3D(P, mx, my, mz, localYaw, primaryId, recoil, accentCol, goldCol, heatR = 0, tScale = 0.64, hullCol = [0.78, 0.80, 0.83]) {
    // Deep solid cylindrical armored barbette embedding cleanly into curved hull roof (zero gap from any angle!)
    drawPBRPart(P, meshCyl, mx, my - 1.35, mz, 0, 0, Math.PI * 0.5, 3.0, 11.4 * tScale, 11.4 * tScale, 1, [0.34, 0.38, 0.44], hullCol, 0.86, 0.30);
    drawPBRPart(P, meshCyl, mx, my - 0.14, mz, 0, 0, Math.PI * 0.5, 0.56, 12.1 * tScale, 12.1 * tScale, 1, [0.58, 0.62, 0.68], goldCol, 0.88, 0.28);
    const T = m4.create(), L = m4.create();
    m4.fromTRS(L, mx, my, mz, 0, -localYaw, 0, tScale, tScale, tScale);
    m4.mul(T, P, L);

    const gunmetal = [0.22, 0.25, 0.30];
    const steelRim = [0.58, 0.62, 0.68];
    const ti = [0.74, 0.78, 0.83];
    const dark = [0.045, 0.055, 0.075];

    // === SLEEK HULL-MATCHED FACETED STEALTH TURRET CUPOLA (zero overhang or floating rims!) ===
    // Solid circular slewing neck + matching octagonal base plinth seated flush underneath cupola
    drawPBRPart(T, meshCyl, 0, 0.12, 0, 0, 0, Math.PI * 0.5, 0.65, 11.6, 11.6, 1, [0.26, 0.30, 0.36], hullCol, 0.86, 0.34);
    drawPBRPart(T, meshCupola, 0, 0.18, 0, 0, 0, 0, 12.1, 0.65, 10.7, 1, [0.46, 0.50, 0.56], hullCol, 0.86, 0.32);
    // Main armored faceted cupola finished in exact same pressurized aerospace hull paint & riveted panels!
    drawPBRPart(T, meshCupola, 0, 0.65, 0, 0, 0, 0, 11.8, 4.3, 10.4, 0, hullCol, accentCol, 0.26, 0.34, 0, 0, [0,0,0], 0.56, 0.56);

    // Flush-recessed dark vertical gun mantlet slot embedded cleanly inside sloped front glacis (+0.755 rad matches slope!)
    const mantletW = primaryId === 'laser' ? 3.55 : primaryId === 'railgun' ? 3.20 : primaryId === 'autocannon' ? 3.00 : 2.65;
    drawPBRPart(T, meshBox, 5.10, 2.48, 0, 0, 0, 0.755, 1.45, 2.85, mantletW, 1, dark, goldCol, 0.60, 0.70);
    for (const sgn of [-1, 1]) {
      drawPBRPart(T, meshBox, 5.20, 2.48, sgn * (mantletW * 0.5 + 0.11), 0, 0, 0.755, 0.90, 2.95, 0.22, 1, steelRim, goldCol, 0.88, 0.26);
    }

    // Subtle machined circular crew/maintenance hatch seated flush on roof
    drawPBRPart(T, meshCyl, -0.85, 4.92, 0, 0, 0, Math.PI * 0.5, 0.34, 3.25, 3.25, 1, steelRim, accentCol, 0.82, 0.30);
    drawPBRPart(T, meshCyl, -0.85, 5.05, 0, 0, 0, Math.PI * 0.5, 0.16, 2.65, 2.65, 1, gunmetal, goldCol, 0.86, 0.32);

    // Compact rear bustle louver vent embedded flush into rear sloped wall (-0.59 rad matches rear slope!)
    drawPBRPart(T, meshBox, -5.85, 2.48, 0, 0, 0, -0.59, 0.95, 2.0, 4.2, 1, gunmetal, goldCol, 0.86, 0.34);
    for (const rz of [-1.45, -0.48, 0.48, 1.45]) {
      drawPBRPart(T, meshBox, -6.22, 2.48, rz, 0, 0, -0.59, 0.30, 1.55, 0.28, 4, [0.76,0.80,0.85], accentCol, 0.35, 0.34, heatR);
    }
    // Thin subtle faction accent band recessed near rear bustle shoulder
    drawPBRPart(T, meshBox, -5.05, 3.92, 0, 0, 0, -0.59, 0.55, 0.34, 3.8, 6, accentCol, goldCol, 0.20, 0.34);

    // Solidly anchored EO/IR fire-control optics pod on flat central roof + embedded antenna boot
    drawPBRPart(T, meshCyl, 0.55, 4.92, 1.55, 0, 0, Math.PI * 0.5, 0.65, 1.35, 1.35, 1, [0.34, 0.38, 0.44], goldCol, 0.86, 0.32);
    drawPBRPart(T, meshBox, 0.55, 5.45, 1.55, 0, 0, 0, 1.75, 0.88, 1.38, 1, [0.46, 0.50, 0.56], goldCol, 0.84, 0.30);
    drawPBRPart(T, meshCyl, 1.42, 5.45, 1.55, 0, 0, 0, 0.50, 0.72, 0.72, 1, steelRim, goldCol, 0.90, 0.24);
    drawPBRPart(T, meshSphere, 1.65, 5.45, 1.55, 0, 0, 0, 0.32, 0.32, 0.32, 8, [0.05, 0.15, 0.28], goldCol, 0.92, 0.05);
    drawPBRPart(T, meshCyl, -2.55, 4.95, -1.35, 0, 0, Math.PI * 0.5, 0.55, 0.58, 0.58, 1, [0.34, 0.38, 0.44], goldCol, 0.86, 0.30);
    drawPBRPart(T, meshCyl, -2.55, 6.25, -1.35, 0, 0, Math.PI * 0.5, 2.3, 0.14, 0.14, 1, ti, goldCol, 0.90, 0.24);

    const rx = -recoil * 3.2;

    if (primaryId === 'railgun') {
      // === SLEEK TWIN-RAIL ELECTROMAGNETIC CANNON (clean dark gunmetal, restrained core glow) ===
      drawPBRPart(T, meshBox, 5.8, 2.65, 0, 0, 0, 0, 2.6, 1.9, 3.3, 1, gunmetal, goldCol, 0.90, 0.26);
      for (const sgn of [-1, 1]) {
        drawPBRPart(T, meshBox, rx + 15.2, 2.65, sgn * 0.98, 0, 0, 0, 19.6, 0.78, 0.56, 1, gunmetal, goldCol, 0.92, 0.22);
        drawPBRPart(T, meshBox, rx + 15.2, 3.06, sgn * 0.98, 0, 0, 0, 19.0, 0.18, 0.42, 1, steelRim, goldCol, 0.94, 0.20);
      }
      // Narrow plasma accelerator slit visible between rails (subtle cool blue, intensifies when hot!)
      const railGlow = [
        Math.min(1.9, 0.10 + heatR * 1.4),
        Math.max(0.32, 0.68 + heatR * 0.28),
        Math.max(0.28, 1.42 - heatR * 0.85)
      ];
      drawPBRPart(T, meshBox, rx + 14.9, 2.65, 0, 0, 0, 0, 18.4, 0.18, 0.34, 7, [0,0,0],[0,0,0],0,0,0,0, railGlow);
      // 4 sleek machined CNC collar clamps (NO bulky neon cages!)
      for (const cx of [8.8, 13.4, 18.0, 22.6]) {
        drawPBRPart(T, meshBox, rx + cx, 3.12, 0, 0, 0, 0, 0.48, 0.20, 2.65, 1, steelRim, goldCol, 0.92, 0.22);
        drawPBRPart(T, meshBox, rx + cx, 2.18, 0, 0, 0, 0, 0.48, 0.20, 2.65, 1, steelRim, goldCol, 0.92, 0.22);
        for (const sgn of [-1, 1]) {
          drawPBRPart(T, meshBox, rx + cx, 2.65, sgn * 1.34, 0, 0, 0, 0.48, 1.12, 0.22, 1, steelRim, goldCol, 0.92, 0.22);
        }
      }
      // Compact muzzle crown
      drawPBRPart(T, meshBox, rx + 25.0, 2.65, 0, 0, 0, 0, 1.05, 1.18, 2.75, 1, gunmetal, goldCol, 0.92, 0.22);
      drawPBRPart(T, meshBox, rx + 25.54, 2.65, 0, 0, 0, 0, 0.14, 0.62, 1.25, 1, dark, dark, 0.5, 0.9);

    } else if (primaryId === 'autocannon') {
      // === SLIM 3-BARREL ROTARY GUNMETAL AUTOCANNON ===
      drawPBRPart(T, meshCyl, 6.2, 2.65, 0, 0, 0, 0, 3.4, 3.0, 3.0, 1, gunmetal, accentCol, 0.88, 0.28);
      const bOffs = [[0, 0.74], [-0.74, -0.56], [0.74, -0.56]];
      for (const [bz, by] of bOffs) {
        drawPBRPart(T, meshCyl, rx + 14.4, 2.65 + by, bz, 0, 0, 0, 17.6, 0.74, 0.74, 1, gunmetal, accentCol, 0.92, 0.22);
        drawPBRPart(T, meshCyl, rx + 9.2,  2.65 + by, bz, 0, 0, 0, 4.2,  0.96, 0.96, 1, [0.30, 0.34, 0.40], accentCol, 0.90, 0.26);
        drawPBRPart(T, meshRing, rx + 23.2, 2.65 + by, bz, 0, 0, 0, 1.05, 0.98, 0.98, 1, [0.18, 0.21, 0.26], accentCol, 0.90, 0.26);
        drawPBRPart(T, meshCyl, rx + 23.72, 2.65 + by, bz, 0, 0, 0, 0.20, 0.58, 0.58, 1, dark, dark, 0.5, 0.90);
      }
      for (const cx of [12.0, 16.5, 20.8]) {
        drawPBRPart(T, meshCyl, rx + cx, 2.65, 0, 0, 0, 0, 0.82, 2.75, 2.75, 1, steelRim, accentCol, 0.90, 0.24);
      }

    } else if (primaryId === 'heavy_cannon') {
      // === SLEEK LONG NAVAL-ORBITAL CANNON (signature silhouette of pasted.png!) ===
      drawPBRPart(T, meshCyl, rx + 7.2, 2.65, 0, 0, 0, 0, 5.8, 2.65, 2.65, 1, [0.30, 0.34, 0.40], goldCol, 0.90, 0.26);
      drawPBRPart(T, meshCyl, rx + 10.6, 2.65, 0, 0, 0, 0, 2.2, 2.22, 2.22, 1, steelRim, goldCol, 0.92, 0.22);
      // Long dark CNC-machined barrel tube
      drawPBRPart(T, meshCyl, rx + 17.8, 2.65, 0, 0, 0, 0, 16.2, 1.48, 1.48, 1, gunmetal, goldCol, 0.92, 0.22);
      // Mid-barrel cylindrical bore evacuator fume extractor
      drawPBRPart(T, meshCyl, rx + 16.8, 2.65, 0, 0, 0, 0, 3.6, 2.10, 2.10, 1, [0.28, 0.32, 0.38], goldCol, 0.90, 0.24);
      drawPBRPart(T, meshRing, rx + 15.0, 2.65, 0, 0, 0, 0, 0.45, 2.18, 2.18, 1, steelRim, goldCol, 0.92, 0.22);
      drawPBRPart(T, meshRing, rx + 18.6, 2.65, 0, 0, 0, 0, 0.45, 2.18, 2.18, 1, steelRim, goldCol, 0.92, 0.22);
      // Compact slotted cylindrical muzzle collar & dark hollow bore tip
      drawPBRPart(T, meshRing, rx + 25.4, 2.65, 0, 0, 0, 0, 1.4, 1.92, 1.92, 1, gunmetal, goldCol, 0.92, 0.22);
      drawPBRPart(T, meshRing, rx + 26.2, 2.65, 0, 0, 0, 0, 0.45, 1.96, 1.96, 1, steelRim, goldCol, 0.92, 0.22);
      drawPBRPart(T, meshCyl, rx + 26.32, 2.65, 0, 0, 0, 0, 0.24, 1.24, 1.24, 1, dark, dark, 0.5, 0.92);

    } else if (primaryId === 'gauss_twin') {
      // === TITAN HEAVY TWIN COIL-RING GAUSS CANNON (armored twin barrels + copper induction collars) ===
      drawPBRPart(T, meshBox, 6.2, 2.65, 0, 0, 0, 0, 3.6, 2.35, 4.4, 1, gunmetal, goldCol, 0.90, 0.24);
      for (const sgn of [-1, 1]) {
        const bz = sgn * 1.48;
        drawPBRPart(T, meshCyl, rx + 16.4, 2.65, bz, 0, 0, 0, 21.8, 1.38, 1.38, 1, gunmetal, goldCol, 0.92, 0.22);
        drawPBRPart(T, meshCyl, rx + 10.0, 2.65, bz, 0, 0, 0, 5.2, 1.88, 1.88, 0, hullCol, accentCol, 0.34, 0.30, 0, 0, [0,0,0], 0.5, 0.5);
        for (const cx of [13.5, 17.5, 21.5, 25.0]) {
          drawPBRPart(T, meshRing, rx + cx, 2.65, bz, 0, 0, 0, 0.62, 2.02, 2.02, 2, goldCol, goldCol, 0.94, 0.22);
        }
        const slitCol = [0.22 + heatR * 1.25, 0.72 + heatR * 0.25, 1.55 - heatR * 0.6];
        drawPBRPart(T, meshBox, rx + 16.8, 3.38, bz, 0, 0, 0, 17.2, 0.16, 0.32, 7, [0,0,0],[0,0,0],0,0,0,0, slitCol);
        drawPBRPart(T, meshRing, rx + 27.3, 2.65, bz, 0, 0, 0, 0.65, 1.72, 1.72, 1, steelRim, goldCol, 0.92, 0.22);
        drawPBRPart(T, meshCyl, rx + 27.45, 2.65, bz, 0, 0, 0, 0.24, 1.02, 1.02, 1, dark, dark, 0.5, 0.90);
      }

    } else if (primaryId === 'plasma_beam') {
      // === TITAN HEAVY PLASMA LANCE DIRECTOR (elongated focusing rail + dual emitter rings) ===
      drawPBRPart(T, meshCyl, 7.6, 2.65, 0, 0, 0, 0, 8.6, 4.45, 4.45, 0, hullCol, accentCol, 0.30, 0.28, 0, 0, [0,0,0], 0.85, 0.85);
      drawPBRPart(T, meshRing, 6.2, 2.65, 0, 0, 0, 0, 0.75, 4.80, 4.80, 1, steelRim, accentCol, 0.90, 0.24);
      for (const sgn of [-1, 1]) {
        drawPBRPart(T, meshBox, 15.2, 2.65, sgn * 1.95, 0, 0, 0, 15.4, 0.95, 0.65, 1, gunmetal, accentCol, 0.92, 0.22);
      }
      for (const cx of [11.2, 15.4, 19.6]) {
        drawPBRPart(T, meshRing, cx, 2.65, 0, 0, 0, 0, 0.65, 4.15, 4.15, cx === 15.4 ? 2 : 1, cx === 15.4 ? goldCol : steelRim, accentCol, 0.92, 0.22);
      }
      const lanceGlow = [0.22 + heatR * 0.95, 0.68 + heatR * 0.55, 1.45 + heatR * 0.85];
      drawPBRPart(T, meshCyl, 15.6, 2.65, 0, 0, 0, 0, 13.8, 1.28, 1.28, 7, [0,0,0],[0,0,0],0,0,0,0, lanceGlow);
      drawPBRPart(T, meshRing, 22.8, 2.65, 0, 0, 0, 0, 0.85, 4.45, 4.45, 1, gunmetal, goldCol, 0.92, 0.22);
      drawPBRPart(T, meshSphere, 22.4, 2.65, 0, 0, 0, 0, 1.65, 1.65, 1.65, 7, [0,0,0],[0,0,0],0,0,0,0, lanceGlow);

    } else {
      // === COMPACT HIGH-ENERGY LASER BEAM DIRECTOR SHROUD ===
      drawPBRPart(T, meshCyl, 7.2, 2.65, 0, 0, 0, 0, 7.4, 4.15, 4.15, 0, hullCol, accentCol, 0.30, 0.30, 0, 0, [0,0,0], 0.8, 0.8);
      drawPBRPart(T, meshRing, 6.0, 2.65, 0, 0, 0, 0, 0.72, 4.45, 4.45, 1, steelRim, accentCol, 0.90, 0.24);
      drawPBRPart(T, meshRing, 9.6, 2.65, 0, 0, 0, 0, 0.65, 4.45, 4.45, 6, accentCol, goldCol, 0.24, 0.30);
      drawPBRPart(T, meshRing, 11.4, 2.65, 0, 0, 0, 0, 1.65, 4.68, 4.68, 1, gunmetal, accentCol, 0.90, 0.24);
      drawPBRPart(T, meshRing, 12.25, 2.65, 0, 0, 0, 0, 0.45, 4.82, 4.82, 1, steelRim, accentCol, 0.92, 0.22);
      drawPBRPart(T, meshCyl, 11.0, 2.65, 0, 0, 0, 0, 0.6, 3.8, 3.8, 8, [0.05, 0.14, 0.28], accentCol, 0.94, 0.05);
      // Restrained sapphire emitter optic core (brightens during heat/fire)
      drawPBRPart(T, meshSphere, 11.25, 2.65, 0, 0, 0, 0, 1.35, 1.35, 1.35, 7, [0,0,0],[0,0,0],0,0,0,0, [0.10 + heatR*0.70, 0.54 + heatR*0.78, 1.12 + heatR*1.05]);
      drawPBRPart(T, meshBox, 12.15, 2.65, 0, 0, 0, 0, 0.26, 4.5, 0.24, 1, steelRim, accentCol, 0.92, 0.22);
      drawPBRPart(T, meshBox, 12.15, 2.65, 0, 0, 0, 0, 0.26, 0.24, 4.5, 1, steelRim, accentCol, 0.92, 0.22);
    }
  }

  // Compact flanking secondary stealth-cupola turret used across all Titan-class stations
  function drawSecondaryTurret3D(P, mx, my, mz, localYaw, secId, accentCol, goldCol, hullCol, sScale = 0.44) {
    drawPBRPart(P, meshCyl, mx, my - 1.2, mz, 0, 0, Math.PI * 0.5, 2.8, 10.6 * sScale, 10.6 * sScale, 1, [0.34, 0.38, 0.44], hullCol, 0.86, 0.30);
    drawPBRPart(P, meshCyl, mx, my - 0.12, mz, 0, 0, Math.PI * 0.5, 0.45, 11.2 * sScale, 11.2 * sScale, 1, [0.58, 0.62, 0.68], goldCol, 0.88, 0.28);
    const T = m4.create(), L = m4.create();
    m4.fromTRS(L, mx, my, mz, 0, -localYaw, 0, sScale, sScale, sScale);
    m4.mul(T, P, L);
    const gunmetal = [0.22, 0.25, 0.30], steelRim = [0.58, 0.62, 0.68];
    drawPBRPart(T, meshCupola, 0, 0.35, 0, 0, 0, 0, 10.2, 3.6, 9.0, 0, hullCol, accentCol, 0.26, 0.34, 0, 0, [0,0,0], 0.5, 0.5);
    drawPBRPart(T, meshCyl, -0.6, 4.0, 0, 0, 0, Math.PI * 0.5, 0.28, 3.0, 3.0, 1, steelRim, goldCol, 0.84, 0.30);
    if (secId === 'sec_pulse' || secId === 'sec_emp') {
      const col = secId === 'sec_emp' ? [0.45, 1.15, 1.75] : [0.30, 1.25, 0.95];
      drawPBRPart(T, meshCyl, 6.2, 2.0, 0, 0, 0, 0, 5.2, 3.0, 3.0, 1, gunmetal, accentCol, 0.90, 0.24);
      drawPBRPart(T, meshRing, 8.8, 2.0, 0, 0, 0, 0, 0.55, 3.35, 3.35, 2, goldCol, goldCol, 0.94, 0.22);
      drawPBRPart(T, meshSphere, 8.75, 2.0, 0, 0, 0, 0, 1.05, 1.05, 1.05, 7, [0,0,0],[0,0,0],0,0,0,0, col);
    } else {
      const bLen = secId === 'sec_rail' ? 14.2 : 9.4;
      for (const sgn of [-1, 1]) {
        drawPBRPart(T, meshCyl, 4.8 + bLen * 0.48, 2.0, sgn * 1.15, 0, 0, 0, bLen, 1.05, 1.05, 1, gunmetal, goldCol, 0.92, 0.22);
        drawPBRPart(T, meshRing, 4.8 + bLen * 0.94, 2.0, sgn * 1.15, 0, 0, 0, 0.48, 1.32, 1.32, 1, steelRim, goldCol, 0.92, 0.22);
      }
      drawPBRPart(T, meshBox, 4.8 + bLen * 0.45, 2.0, 0, 0, 0, 0, 0.55, 0.95, 2.85, 2, goldCol, goldCol, 0.94, 0.24);
    }
  }

  function renderStation3D(ship, scale = 1, timeNow = 0) {
    const f = FACTIONS[ship.faction];
    const dmg = 1 - Math.max(0, Math.min(1, ship.hp / ship.maxHp));
    const heatR = Math.max(0, Math.min(1, ship.heat / ship.heatCap));
    const hull = f.hullRGB, shade = f.shadeRGB, stripe = f.stripeRGB, gold = f.goldRGB;
    const sc = f.solarRGB, sb = f.solarBusRGB;
    const hasUtil = id => ship.util === id || (f.isTitan && ship.util2 === id);
    const hasArmor = hasUtil('armor');
    const hasRad = hasUtil('radiator');
    const hasCap = hasUtil('capacitor');
    const hasCiws = hasUtil('ciws');
    const hasReactor = hasUtil('reactor');
    const hasFcs = hasUtil('fcs_array');

    const P = m4.create(), S = m4.create();
    m4.fromShip(P, ship.x, ship.y3d || 0, ship.z, ship.angle, ship.pitch || 0, ship.roll || 0);
    if (scale !== 1) {
      m4.fromTRS(S, 0, 0, 0, 0, 0, 0, scale, scale, scale);
      m4.mul(P, P, S);
    }

    const turretYaw = angleDiff(ship.angle, ship.aimAngle);
    const secYaw = ship.secAimAngle !== undefined ? angleDiff(ship.angle, ship.secAimAngle) : turretYaw;
    const radScale = (ship.venting || hasRad) ? 1.38 : 1.0;
    const solarTilt = Math.sin(timeNow * 0.16 + (ship.id || 0)) * 0.10 + 0.15;

    if (f.id === 'cn') {
      // === CHINA: TIANGONG-V Authentic T-Shaped Modular Combat Core ===
      drawTruss3D(P, -50, 50, -6, 0, 4.6, [0.76, 0.80, 0.86]);
      drawSolarWing3D(P, -6, 1.4, -35, 44, 13.5, solarTilt, sc, sb, gold, dmg);
      drawSolarWing3D(P, -6, 1.4,  35, 44, 13.5, solarTilt, sc, sb, gold, dmg);
      drawSolarWing3D(P, -22, 0.6, -21, 24, 8.2, -solarTilt, sc, sb, gold, dmg);
      drawSolarWing3D(P, -22, 0.6,  21, 24, 8.2, -solarTilt, sc, sb, gold, dmg);

      // Corrugated ammonia radiators with extended manifold pipe & cross-boom braces linking rear solar wings to main truss
      drawPBRPart(P, meshBox, -24, 0, -14.5, 0, 0, 0, 12.5, 0.55, 11.5 * radScale, 4, [0.90,0.93,0.97], hull, 0.28, 0.32, heatR, 0, [0,0,0], 1.5, 1.2);
      drawPBRPart(P, meshBox, -24, 0,  14.5, 0, 0, 0, 12.5, 0.55, 11.5 * radScale, 4, [0.90,0.93,0.97], hull, 0.28, 0.32, heatR, 0, [0,0,0], 1.5, 1.2);
      drawPBRPart(P, meshCyl, -24, 0, 0, 0, Math.PI * 0.5, 0, 44 * radScale, 0.95, 0.95, 1, [0.76,0.8,0.84], hull, 0.86, 0.32);
      for (const sgn of [-1, 1]) {
        drawStrut(P, -22, 0.4, sgn * 20.5, -6, 0.8, sgn * 20.5, 0.95, [0.68, 0.72, 0.78]);
        drawStrut(P, -24, 0.0, sgn * 10.5, -6, 0.0, sgn * 10.5, 0.85, [0.68, 0.72, 0.78]);
      }

      // Tianhe main pressurized core + flange collars + gold MLI ring + crimson band
      drawPBRPart(P, meshCyl, -2, 0, 0, 0, 0, 0, 48, 12.6, 12.6, 0, hull, stripe, 0.28, 0.34, 0, dmg, [0,0,0], 2.2, 2.0);
      drawModuleFlanges(P, -2, 0, 0, 48, 12.7, [0.76,0.8,0.86], gold, 4);
      drawPBRPart(P, meshCyl, 5.5, 0, 0, 0, 0, 0, 6.2, 13.0, 13.0, 6, stripe, gold, 0.24, 0.32, 0, 0, [0,0,0], 1.5, 2);
      drawPBRPart(P, meshCyl, 13.5, 0, 0, 0, 0, 0, 5.2, 13.0, 13.0, 2, gold, gold, 0.96, 0.24, 0, 0, [0,0,0], 1.8, 2.2);

      // Aft Tianzhou propulsion skirt + solid bulkhead disc + gimballed twin bell nozzles
      drawPBRPart(P, meshTaper, -29.5, 0, 0, 0, 0, Math.PI, 10.5, 12.0, 12.0, 5, shade, hull, 0.78, 0.38, 0, 0, [0,0,0], 1.5, 2);
      drawPBRPart(P, meshCyl, -34.0, 0, 0, 0, 0, 0, 1.4, 8.6, 8.6, 1, [0.34, 0.38, 0.44], gold, 0.86, 0.32);
      for (const oz of [-4.0, 4.0]) {
        drawPBRPart(P, meshCyl, -33.6, 0, oz, 0, 0, 0, 2.2, 3.0, 3.0, 1, [0.46, 0.50, 0.56], gold, 0.88, 0.30);
        drawPBRPart(P, meshNozzle, -35.2, 0, oz, 0, 0, 0, 6.2, 5.4, 5.4, 5, [0.24,0.26,0.3], gold, 0.88, 0.3);
      }

      // Lateral lab modules (Mengtian/Wentian) + end cones + flange ribs + anchored handrails & RCS
      for (const sgn of [-1, 1]) {
        const mz = sgn * 16;
        drawPBRPart(P, meshCyl, 6, 0, mz, 0, 0, 0, 23, 9.4, 9.4, 0, hull, stripe, 0.28, 0.34, 0, dmg, [0,0,0], 1.6, 1.5);
        drawModuleFlanges(P, 6, 0, mz, 23, 9.5, [0.76,0.8,0.86], gold, 2);
        drawPBRPart(P, meshTaper, 19.2, 0, mz, 0, 0, 0, 4.2, 9.1, 9.1, 1, shade, stripe, 0.72, 0.36);
        drawPBRPart(P, meshCyl, 21.7, 0, mz, 0, 0, 0, 1.5, 6.5, 6.5, 2, gold, gold, 0.96, 0.20, 0, 0, [0,0,0], 1.6, 1.6);
        drawPBRPart(P, meshRing, 21.1, 0, mz, 0, 0, 0, 0.65, 6.85, 6.85, 1, [0.46, 0.50, 0.56], gold, 0.88, 0.28);
        // Cryo coolant bridge pipe + bolted EVA grab-rail along outer lab flank
        drawPBRPart(P, meshCyl, 1.5, -1.2, sgn * 9.8, 0, Math.PI * 0.5, 0, 12.0, 0.75, 0.75, 1, [0.76,0.8,0.86], gold, 0.9, 0.26);
        drawHandrail(P, 6, 2.8, sgn * 20.4, 15.0, gold, -0.75, -sgn * 1.45, 4);
        drawRCSQuad(P, -2.5, 3.2, sgn * 17.8, gold, 1.2, sgn * 16.0);
      }

      // Forward octagonal multi-port docking node + stepped collar + concentric mechanical docking bulkhead
      drawPBRPart(P, meshOcta, 24.5, 0, 0, 0, 0, 0, 9.6, 12.6, 12.6, 0, hull, stripe, 0.30, 0.34, 0, 0, [0,0,0], 1.2, 1.2);
      drawPBRPart(P, meshTaper, 30.8, 0, 0, 0, 0, 0, 3.8, 11.4, 11.4, 0, hull, stripe, 0.30, 0.34, 0, 0, [0,0,0], 1.0, 1.0);
      drawDockingPort3D(P, 33.0, 0, 0, 8.6, hull, gold);
      // Star-tracker optical baffle canisters seated flush on forward node cheeks
      for (const sgn of [-1, 1]) {
        drawPBRPart(P, meshCyl, 24.8, 4.15, sgn * 3.9, 0, 0, -0.35, 2.2, 1.35, 1.35, 1, [0.28,0.32,0.38], gold, 0.88, 0.28);
        drawPBRPart(P, meshSphere, 25.8, 4.55, sgn * 3.9, 0, 0, 0, 0.48, 0.48, 0.48, 8, [0.06,0.18,0.32], gold, 0.92, 0.05);
      }
      // Anchored sensor boom with solid stanchion struts down into core/lab bridge
      drawStrut(P, 17, 4.2, 8.8, 16.5, 0.4, 6.2, 0.72, [0.64, 0.68, 0.74]);
      drawStrut(P, 19.5, 4.4, 9.6, 19.5, 1.6, 13.0, 0.48, [0.64, 0.68, 0.74]);
      drawPBRPart(P, meshBox, 17, 4.2, 8.8, 0, -0.35, 0.12, 12, 1.0, 1.0, 0, [0.92,0.94,0.97], stripe, 0.4, 0.3);
      drawPBRPart(P, meshSphere, 22.8, 4.8, 10.6, 0, 0, 0, 1.5, 1.5, 1.5, 6, stripe, gold, 0.4, 0.3);
      // Bolted gold EVA handrails along main core roof flanks (clear of dish & red band!)
      for (const sgn of [-1, 1]) {
        drawHandrail(P, -4.5, 5.45, sgn * 3.9, 11.0, gold, -1.65, -sgn * 0.9, 4);
      }

      drawDishAntenna(P, -16.5, 5.85, -1.8, 4.2, -0.6, 0.55, hull, gold, 2.2);

      drawMissilePod3D(P, 6, 4.70, -16, ship.missile, stripe, gold, 0.62, hull);
      drawMissilePod3D(P, 6, 4.70,  16, ship.missile, stripe, gold, 0.62, hull);
      drawTurret3D(P, 15.8, 6.32, 0, turretYaw, ship.primary, ship.recoil, stripe, gold, heatR, 0.66, hull);

    } else if (f.id === 'us') {
      // === USA: LIBERTY-IX (ISS Integrated X-Truss + 8 Giant Copper-Gold SAW Wings + Cupola) ===
      drawTruss3D(P, -68, 68, 0, 0, 5.8, [0.78, 0.82, 0.87]);
      drawSolarWing3D(P, -6, 1.5, -55, 50, 12.2, solarTilt, sc, sb, gold, dmg);
      drawSolarWing3D(P,  6, 1.5, -40, 48, 11.8, solarTilt, sc, sb, gold, dmg);
      drawSolarWing3D(P, -6, 1.5,  55, 50, 12.2, solarTilt, sc, sb, gold, dmg);
      drawSolarWing3D(P,  6, 1.5,  40, 48, 11.8, solarTilt, sc, sb, gold, dmg);

      // Cross-boom braces linking offset SAW wings and radiator manifold solidly onto the x=0 integrated truss
      for (const sgn of [-1, 1]) {
        drawStrut(P, -6, 1.2, sgn * 55, 0, 0.4, sgn * 55, 1.05, [0.70, 0.74, 0.80]);
        drawStrut(P,  6, 1.2, sgn * 40, 0, 0.4, sgn * 40, 1.05, [0.70, 0.74, 0.80]);
        drawStrut(P, -16, 0.0, sgn * 18.5, 0, 0.0, sgn * 18.5, 0.90, [0.70, 0.74, 0.80]);
      }

      drawPBRPart(P, meshBox, -16, 0, -19, 0, 0, 0, 12.5, 0.55, 19 * radScale, 4, [0.92,0.94,0.98], hull, 0.24, 0.32, heatR, 0, [0,0,0], 1.5, 1.8);
      drawPBRPart(P, meshBox, -16, 0,  19, 0, 0, 0, 12.5, 0.55, 19 * radScale, 4, [0.92,0.94,0.98], hull, 0.24, 0.32, heatR, 0, [0,0,0], 1.5, 1.8);
      drawPBRPart(P, meshCyl, -16, 0, 0, 0, Math.PI * 0.5, 0, 38 * radScale, 0.9, 0.9, 1, [0.76,0.8,0.84], hull, 0.86, 0.32);

      drawPBRPart(P, meshCyl, 0, 0, 0, 0, 0, 0, 44, 12.2, 12.2, 0, hull, stripe, 0.28, 0.34, 0, dmg, [0,0,0], 2.2, 2.0);
      drawModuleFlanges(P, 0, 0, 0, 44, 12.3, [0.78,0.82,0.86], gold, 4);
      drawPBRPart(P, meshCyl, 13.5, 0, 0, 0, 0, 0, 5.4, 12.6, 12.6, 6, stripe, gold, 0.22, 0.32);

      for (const sgn of [-1, 1]) {
        const mz = sgn * 13.5;
        drawPBRPart(P, meshCyl, 7, 0, mz, 0, 0, 0, 22, 8.8, 8.8, 0, hull, stripe, 0.28, 0.34, 0, dmg, [0,0,0], 1.6, 1.5);
        drawModuleFlanges(P, 7, 0, mz, 22, 8.9, [0.78,0.82,0.86], gold, 2);
        drawPBRPart(P, meshCyl, 18.8, 0, mz, 0, 0, 0, 1.8, 6.2, 6.2, 2, gold, gold, 0.96, 0.20, 0, 0, [0,0,0], 1.5, 1.5);
        drawPBRPart(P, meshRing, 18.2, 0, mz, 0, 0, 0, 0.60, 6.6, 6.6, 1, [0.46, 0.50, 0.56], gold, 0.88, 0.28);
        drawHandrail(P, 7, 2.75, sgn * 17.6, 14.0, gold, -0.7, -sgn * 1.4, 4);
        drawPBRPart(P, meshCyl, -2, 0, sgn * 8.5, 0, Math.PI * 0.5, 0, 9.0, 0.72, 0.72, 1, [0.78,0.82,0.86], gold, 0.9, 0.26);
        drawRCSQuad(P, 0, 2.95, sgn * 28, gold, 1.4, sgn * 28);
      }
      drawPBRPart(P, meshCyl, -16, 0, 0, 0, 0, 0, 18, 9.8, 9.8, 2, gold, gold, 0.96, 0.24, 0, 0, [0,0,0], 2.2, 2.0);
      drawPBRPart(P, meshCyl, -24.8, 0, 0, 0, 0, 0, 1.6, 9.2, 9.2, 1, [0.34, 0.38, 0.44], gold, 0.86, 0.32);
      for (const oz of [-4.4, 4.4]) {
        drawPBRPart(P, meshCyl, -25.4, 0, oz, 0, 0, 0, 2.2, 3.2, 3.2, 1, [0.46, 0.50, 0.56], gold, 0.88, 0.30);
        drawPBRPart(P, meshNozzle, -27.4, 0, oz, 0, 0, 0, 6.5, 5.6, 5.6, 5, [0.22,0.25,0.3], gold, 0.88, 0.3);
      }

      drawPBRPart(P, meshCyl, 23.2, 1.8, 0, 0, 0, Math.PI * 0.5, 2.8, 7.2, 7.2, 5, [0.32,0.36,0.42], stripe, 0.8, 0.34);
      drawPBRPart(P, meshSphere, 23.2, 3.15, 0, 0, 0, 0, 3.5, 2.75, 3.5, 8, [0.08,0.16,0.28], stripe, 0.88, 0.07);
      drawPBRPart(P, meshRing, 23.2, 2.95, 0, 0, 0, Math.PI * 0.5, 0.85, 7.4, 7.4, 1, [0.76,0.8,0.86], gold, 0.88, 0.3);
      // Forward ISS PMA docking adapter cone + star tracker
      drawPBRPart(P, meshTaper, 25.0, -0.4, 0, 0, 0, 0, 3.8, 7.2, 7.2, 0, hull, stripe, 0.30, 0.34, 0, 0, [0,0,0], 0.9, 0.9);
      drawDockingPort3D(P, 26.8, -0.4, 0, 5.6, hull, gold);

      // Anchor dishes solidly on the x=0 truss beam behind the RCS quads
      drawDishAntenna(P, 0, 2.4, -33.5, 4.0, 0.3, 0.65, hull, gold, 2.4);
      drawDishAntenna(P, 0, 2.4,  33.5, 3.5, -0.4, 0.5, hull, gold, 2.4);

      // Solid steel truss mounting saddles beneath truss-mounted missile pods
      for (const sgn of [-1, 1]) {
        drawPBRPart(P, meshBox, 0, 2.4, sgn * 22, 0, 0, 0, 6.8, 1.35, 6.2, 1, [0.38, 0.42, 0.48], hull, 0.86, 0.32);
      }
      drawMissilePod3D(P, 0, 3.5, -22, ship.missile, stripe, gold, 0.62, hull);
      drawMissilePod3D(P, 0, 3.5,  22, ship.missile, stripe, gold, 0.62, hull);
      drawTurret3D(P, 11, 6.28, 0, turretYaw, ship.primary, ship.recoil, stripe, gold, heatR, 0.65, hull);

    } else if (f.id === 'ru') {
      // === RUSSIA: ZVEZDA-M Rugged Stepped Bastion + External Propellant Tanks + Spherical Node ===
      drawTruss3D(P, -38, 38, -12, 0, 4.8, [0.60, 0.64, 0.58]);
      drawSolarWing3D(P, -16, 1.0, -31, 36, 11.5, solarTilt, sc, sb, gold, dmg);
      drawSolarWing3D(P, -16, 1.0,  31, 36, 11.5, solarTilt, sc, sb, gold, dmg);
      drawSolarWing3D(P,  6, 0.6, -34, 24, 9.2, -solarTilt, sc, sb, gold, dmg);
      drawSolarWing3D(P,  6, 0.6,  34, 24, 9.2, -solarTilt, sc, sb, gold, dmg);

      // Cross-boom braces linking offset solar wings & radiator manifold solidly onto the x=-12 truss
      for (const sgn of [-1, 1]) {
        drawStrut(P, -16, 0.8, sgn * 31, -12, 0.4, sgn * 31, 0.95, [0.56, 0.60, 0.54]);
        drawStrut(P,   6, 0.5, sgn * 34, -12, 0.2, sgn * 34, 0.95, [0.56, 0.60, 0.54]);
        drawStrut(P, -25, 0.0, sgn * 16.5, -12, 0.0, sgn * 16.5, 0.88, [0.56, 0.60, 0.54]);
      }

      drawPBRPart(P, meshBox, -25, 0, -16.5, 0, 0, 0, 12.5, 0.6, 12.5 * radScale, 4, [0.85,0.87,0.83], hull, 0.25, 0.38, heatR, 0, [0,0,0], 1.5, 1.2);
      drawPBRPart(P, meshBox, -25, 0,  16.5, 0, 0, 0, 12.5, 0.6, 12.5 * radScale, 4, [0.85,0.87,0.83], hull, 0.25, 0.38, heatR, 0, [0,0,0], 1.5, 1.2);
      drawPBRPart(P, meshCyl, -25, 0, 0, 0, Math.PI * 0.5, 0, 33 * radScale, 0.9, 0.9, 1, [0.62,0.66,0.60], hull, 0.86, 0.36);

      drawPBRPart(P, meshCyl, -22, 0, 0, 0, 0, 0, 20, 17.2, 17.2, 5, shade, stripe, 0.76, 0.42, 0, dmg, [0,0,0], 1.6, 2.2);
      drawModuleFlanges(P, -22, 0, 0, 20, 17.4, [0.46,0.5,0.44], gold, 2);
      drawPBRPart(P, meshCyl, -31.8, 0, 0, 0, 0, 0, 1.6, 15.8, 15.8, 1, [0.34, 0.37, 0.34], gold, 0.86, 0.32);
      for (const oz of [-5.2, 0, 5.2]) {
        drawPBRPart(P, meshCyl, -32.2, 0, oz, 0, 0, 0, 2.2, 3.0, 3.0, 1, [0.46, 0.50, 0.44], gold, 0.88, 0.30);
        drawPBRPart(P, meshNozzle, -33.8, 0, oz, 0, 0, 0, 6.8, 5.0, 5.0, 5, [0.22,0.24,0.22], gold, 0.88, 0.32);
      }
      for (const sgn of [-1, 1]) {
        drawStrut(P, -14, 6.4, sgn * 9.2, -14, 3.2, sgn * 4.8, 1.8, [0.46, 0.50, 0.44]);
        drawPBRPart(P, meshSphere, -14, 6.4, sgn * 9.2, 0, 0, 0, 3.2, 3.2, 3.2, 2, gold, gold, 0.92, 0.28);
        drawRCSQuad(P, -20, 4.4, sgn * 7.6, stripe, 2.5, sgn * 4.4);
      }

      drawPBRPart(P, meshCyl, -3, 0, 0, 0, 0, 0, 32, 14.0, 14.0, 0, hull, stripe, 0.34, 0.42, 0, dmg, [0,0,0], 2.0, 2.0);
      drawModuleFlanges(P, -3, 0, 0, 32, 14.2, [0.58,0.62,0.56], stripe, 3);
      drawPBRPart(P, meshCyl, 3, 0, 0, 0, 0, 0, 6, 14.4, 14.4, 6, stripe, gold, 0.36, 0.34);

      for (const sgn of [-1, 1]) {
        const mz = sgn * 16.5;
        drawPBRPart(P, meshCyl, 9, 0, mz, 0, 0, 0, 21, 10.2, 10.2, 0, shade, stripe, 0.44, 0.42, 0, dmg, [0,0,0], 1.5, 1.5);
        drawModuleFlanges(P, 9, 0, mz, 21, 10.3, [0.48,0.52,0.46], stripe, 2);
        drawPBRPart(P, meshCyl, 20.5, 0, mz, 0, 0, 0, 2.4, 7.6, 7.6, 5, [0.28,0.3,0.28], stripe, 0.8, 0.4);
        drawPBRPart(P, meshCyl, 4, -1.5, sgn * 10.2, 0, Math.PI * 0.5, 0, 10.5, 0.85, 0.85, 1, [0.62,0.66,0.60], gold, 0.88, 0.30);
        drawHandrail(P, 9, 3.1, sgn * 21.5, 14.5, gold, -0.8, -sgn * 1.6, 4);
      }

      drawPBRPart(P, meshSphere, 19.8, 0, 0, 0, 0, 0, 8.2, 8.2, 8.2, 0, hull, stripe, 0.36, 0.38, 0, dmg, [0,0,0], 2.0, 2.0);
      drawPBRPart(P, meshRing, 20.6, 0, 0, 0, 0, 0, 2.8, 17.6, 17.6, 5, [0.30,0.32,0.30], stripe, 0.82, 0.34);
      drawPBRPart(P, meshRing, 23.6, 0, 0, 0, 0, 0, 2.0, 16.2, 16.2, 6, stripe, gold, 0.35, 0.30);
      drawDockingPort3D(P, 27.6, 0, 0, 7.6, hull, gold);
      // Russian Kurs rendezvous antenna & optical baffle seated snugly on sphere
      drawPBRPart(P, meshCyl, 24.8, 4.6, 4.0, 0, 0, -0.35, 1.8, 1.1, 1.1, 1, [0.46,0.5,0.44], gold, 0.86, 0.30);

      // Move RU dish antennas onto solid dorsal main core flanks (clear of empty space & gold tanks!)
      drawDishAntenna(P, -6, 6.2, -3.6, 3.8, -0.5, 0.52, hull, gold, 2.2);
      drawDishAntenna(P, -6, 6.2,  3.6, 3.8,  0.5, 0.52, hull, gold, 2.2);

      drawMissilePod3D(P, 8, 5.55, -16.5, ship.missile, stripe, gold, 0.62, hull);
      drawMissilePod3D(P, 8, 5.55,  16.5, ship.missile, stripe, gold, 0.62, hull);
      // Elevated armored dorsal barbette riser clearing spherical collar rings cleanly!
      drawPBRPart(P, meshCyl, 15.0, 6.8, 0, 0, 0, Math.PI * 0.5, 3.4, 8.8, 8.8, 1, [0.42,0.46,0.42], hull, 0.86, 0.32);
      drawTurret3D(P, 15.0, 8.45, 0, turretYaw, ship.primary, ship.recoil, stripe, gold, heatR, 0.64, hull);

    } else if (f.id === 'eu') {
      // === EUROPE: COLUMBUS-X Twin Brushed Aluminum Labs + Bartolomeo Rack + ERA Arm ===
      drawTruss3D(P, -30, 30, -4, 0, 4.6, [0.78, 0.82, 0.88]);
      drawSolarWing3D(P, -12, 1.2, -33, 36, 10.8, 0.24 + solarTilt*0.5, sc, sb, gold, dmg);
      drawSolarWing3D(P, -12, 1.2,  33, 36, 10.8, -0.24 + solarTilt*0.5, sc, sb, gold, dmg);

      // Cross-boom braces linking offset solar wings & radiator manifold solidly onto the x=-4 truss
      for (const sgn of [-1, 1]) {
        drawStrut(P, -12, 0.8, sgn * 28, -4, 0.4, sgn * 28, 0.95, [0.70, 0.74, 0.80]);
        drawStrut(P, -24, 0.0, sgn * 17.5, -4, 0.0, sgn * 17.5, 0.88, [0.70, 0.74, 0.80]);
      }

      drawPBRPart(P, meshBox, -24, 0, -18.5, 0, -0.22, 0, 14.5, 0.52, 12 * radScale, 4, [0.91,0.94,0.98], hull, 0.26, 0.32, heatR, 0, [0,0,0], 1.5, 1.2);
      drawPBRPart(P, meshBox, -24, 0,  18.5, 0,  0.22, 0, 14.5, 0.52, 12 * radScale, 4, [0.91,0.94,0.98], hull, 0.26, 0.32, heatR, 0, [0,0,0], 1.5, 1.2);
      drawPBRPart(P, meshCyl, -24, 0, 0, 0, Math.PI * 0.5, 0, 37 * radScale, 0.9, 0.9, 1, [0.76,0.8,0.86], hull, 0.86, 0.3);

      for (const sgn of [-1, 1]) {
        const mz = sgn * 10.0;
        drawPBRPart(P, meshCyl, 2, 0, mz, 0, 0, 0, 46, 10.4, 10.4, 1, hull, stripe, 0.76, 0.24, 0, dmg, [0,0,0], 2.2, 1.8);
        drawModuleFlanges(P, 2, 0, mz, 46, 10.6, [0.80,0.84,0.90], stripe, 4);
        drawPBRPart(P, meshCyl, 10, 0, mz, 0, 0, 0, 6.0, 10.9, 10.9, 6, stripe, gold, 0.32, 0.3);
        drawPBRPart(P, meshTaper, 26.8, 0, mz, 0, 0, 0, 4.4, 10.2, 10.2, 0, hull, stripe, 0.34, 0.30, 0, 0, [0,0,0], 1.0, 1.0);
        drawDockingPort3D(P, 28.9, 0, mz, 6.2, hull, gold);
        drawPBRPart(P, meshCyl, -21.0, 0, mz, 0, 0, 0, 1.6, 8.8, 8.8, 1, [0.34, 0.38, 0.44], gold, 0.86, 0.32);
        drawPBRPart(P, meshCyl, -21.5, 0, mz, 0, 0, 0, 2.2, 3.0, 3.0, 1, [0.46, 0.50, 0.56], gold, 0.88, 0.30);
        drawPBRPart(P, meshNozzle, -23.0, 0, mz, 0, 0, 0, 6.0, 5.2, 5.2, 5, [0.24,0.28,0.34], gold, 0.88, 0.28);
        drawHandrail(P, 2, 3.1, sgn * 15.1, 24.0, gold, -0.75, -sgn * 1.45, 5);
        drawRCSQuad(P, -12, 3.4, sgn * 13.4, stripe, 1.4, sgn * 10.0);
      }
      drawPBRPart(P, meshCyl, -6, 0, 0, 0, 0, 0, 34, 9.8, 9.8, 1, shade, stripe, 0.78, 0.3);
      // Forward cross-hull structural bridge saddle under main turret so it joins both labs cleanly!
      drawPBRPart(P, meshBox, 16, 1.8, 0, 0, 0, 0, 10.6, 4.0, 14.8, 1, [0.24,0.29,0.36], stripe, 0.88, 0.28);
      drawPBRPart(P, meshBox, 16, 3.9, 0, 0, 0, 0, 9.4, 0.55, 11.4, 1, [0.36,0.42,0.50], gold, 0.90, 0.24);
      drawPBRPart(P, meshBox, 2, 4.8, 9.8, 0, 0, 0, 11, 2.4, 4.2, 5, [0.3,0.36,0.42], stripe, 0.8, 0.36);

      // Articulated ERA robotic arm using true parent-child joint matrices so links never detach!
      const armYaw = turretYaw * 0.35 - 0.55;
      const A1 = m4.create(), A1L = m4.create(), A2 = m4.create(), A2L = m4.create();
      m4.fromTRS(A1L, 11, 4.75, -9.8, 0, -armYaw, 0.14, 1, 1, 1);
      m4.mul(A1, P, A1L);
      drawPBRPart(A1, meshSphere, 0, 0, 0, 0, 0, 0, 1.8, 1.8, 1.8, 6, stripe, gold, 0.4, 0.28);
      drawPBRPart(A1, meshBox, 5.8, 0, 0, 0, 0, 0, 11.6, 1.25, 1.25, 0, [0.92,0.95,0.98], stripe, 0.4, 0.28);
      m4.fromTRS(A2L, 11.6, 0, 0, 0, 0.85, -0.22, 1, 1, 1);
      m4.mul(A2, A1, A2L);
      drawPBRPart(A2, meshSphere, 0, 0, 0, 0, 0, 0, 1.35, 1.35, 1.35, 2, gold, gold, 0.94, 0.24);
      drawPBRPart(A2, meshBox, 4.9, 0, 0, 0, 0, 0, 9.8, 1.05, 1.05, 0, [0.92,0.95,0.98], stripe, 0.4, 0.28);
      drawPBRPart(A2, meshCyl, 9.9, 0, 0, 0, 0, 0, 1.2, 1.5, 1.5, 1, [0.76,0.8,0.86], gold, 0.9, 0.24);

      drawDishAntenna(P, -10, 3.85, -2.2, 4.2, 0.25, 0.48, hull, gold, 2.2);

      // Solid steel truss mounting saddles beneath truss-mounted missile pods
      for (const sgn of [-1, 1]) {
        drawPBRPart(P, meshBox, -4, 1.9, sgn * 21, 0, 0, 0, 6.8, 1.4, 5.8, 1, [0.38, 0.42, 0.48], hull, 0.86, 0.32);
      }
      drawMissilePod3D(P, -4, 3.0, -21, ship.missile, stripe, gold, 0.62, hull);
      drawMissilePod3D(P, -4, 3.0,  21, ship.missile, stripe, gold, 0.62, hull);
      drawTurret3D(P, 16, 4.75, 0, turretYaw, ship.primary, ship.recoil, stripe, gold, heatR, 0.64, hull);

    } else if (f.id === 'cn_titan') {
      // === CHINA TITAN: KUNLUN-T Colossal Concentric Rotating-Ring Orbital Citadel (R=54, span ~160m!) ===
      const R = 54, N = 24;
      const segLen = 2 * R * Math.sin(Math.PI / N) * 1.15;
      // Outer 24-segment pressurized white-gray centrifuge torus ring
      for (let i = 0; i < N; i++) {
        const a = ((i + 0.5) / N) * Math.PI * 2;
        const cx = Math.cos(a) * R, cz = Math.sin(a) * R;
        const ry = -(a + Math.PI * 0.5);
        const isCard = (i % 6 === 0 || i % 6 === 5);
        drawPBRPart(P, meshCyl, cx, 0, cz, 0, ry, 0, segLen, 13.8, 13.8, 0, hull, stripe, 0.28, 0.32, 0, dmg, [0,0,0], 1.1, 1.4);
        // Crimson & gold aerospace accent collar bands on ring joints
        const aj = (i / N) * Math.PI * 2;
        const jx = Math.cos(aj) * R, jz = Math.sin(aj) * R;
        const jry = -(aj + Math.PI * 0.5);
        const colType = i % 3 === 0 ? 2 : i % 3 === 1 ? 6 : 1;
        const colAlb = i % 3 === 0 ? gold : i % 3 === 1 ? stripe : [0.58, 0.62, 0.68];
        drawPBRPart(P, meshCyl, jx, 0, jz, 0, jry, 0, 2.2, 14.5, 14.5, colType, colAlb, gold, colType === 2 ? 0.95 : 0.45, 0.28);
        if (isCard && i % 2 === 0) {
          drawPBRPart(P, meshBox, cx, 6.2, cz, 0, ry, 0, segLen * 0.72, 1.2, 5.2, 1, [0.44, 0.48, 0.54], gold, 0.86, 0.30);
        }
      }
      // Inner armored stabilizer ring (R=26)
      const RI = 26, NI = 16;
      const segIn = 2 * RI * Math.sin(Math.PI / NI) * 1.16;
      for (let i = 0; i < NI; i++) {
        const a = ((i + 0.5) / NI) * Math.PI * 2;
        drawPBRPart(P, meshCyl, Math.cos(a) * RI, 0, Math.sin(a) * RI, 0, -(a + Math.PI * 0.5), 0, segIn, 9.2, 9.2, 1, [0.68, 0.72, 0.78], stripe, 0.78, 0.30, 0, 0, [0,0,0], 0.8, 1.0);
      }
      // 8 heavy radial spokes (4 pressurized crew tunnels + 4 diagonal steel X-truss spokes!)
      for (let k = 0; k < 4; k++) {
        const a = k * Math.PI * 0.5;
        const c = Math.cos(a), s = Math.sin(a);
        drawPBRPart(P, meshCyl, c * 28, 0, s * 28, 0, -a, 0, 52, 11.4, 11.4, 0, hull, stripe, 0.30, 0.34, 0, dmg, [0,0,0], 2.0, 1.6);
        drawPBRPart(P, meshCyl, c * 39, 0, s * 39, 0, -a, 0, 4.0, 12.0, 12.0, 6, stripe, gold, 0.28, 0.32);
        // Diagonal steel truss spokes locking outer ring rigidly to central spire
        const ad = a + Math.PI * 0.25;
        const cd = Math.cos(ad), sd = Math.sin(ad);
        for (const yo of [-2.8, 2.8]) {
          drawStrut(P, cd * 11, yo, sd * 11, cd * 53, yo, sd * 53, 1.35, [0.68, 0.72, 0.78]);
        }
        drawStrut(P, cd * 12, -2.8, sd * 12, cd * 32, 2.8, sd * 32, 0.9, [0.76, 0.80, 0.86]);
        drawStrut(P, cd * 32, 2.8, sd * 32, cd * 52, -2.8, sd * 52, 0.9, [0.76, 0.80, 0.86]);
      }

      // Towering Central Vertical Command Spire / Citadel Drum
      drawPBRPart(P, meshCyl, 0, -1, 0, 0, 0, Math.PI * 0.5, 22, 26.5, 26.5, 0, hull, stripe, 0.30, 0.34, 0, dmg, [0,0,0], 2.2, 2.0);
      drawPBRPart(P, meshCyl, 0, 5.5, 0, 0, 0, Math.PI * 0.5, 4.2, 27.6, 27.6, 6, stripe, gold, 0.26, 0.32);
      drawPBRPart(P, meshCyl, 0, 10.2, 0, 0, 0, Math.PI * 0.5, 7.6, 20.5, 20.5, 2, gold, gold, 0.96, 0.22);
      for (let ri = 0; ri < 8; ri++) {
        const ra = (ri / 8) * Math.PI * 2;
        drawPBRPart(P, meshBox, Math.cos(ra) * 10.45, 10.2, Math.sin(ra) * 10.45, 0, -ra, 0, 1.15, 7.8, 1.45, 1, [0.46, 0.50, 0.56], stripe, 0.86, 0.28);
      }
      drawPBRPart(P, meshCyl, 0, 14.0, 0, 0, 0, Math.PI * 0.5, 1.6, 19.6, 19.6, 1, [0.38, 0.42, 0.48], gold, 0.86, 0.30);
      drawPBRPart(P, meshSphere, 0, -12.2, 0, 0, 0, 0, 9.8, 5.2, 9.8, 5, shade, gold, 0.78, 0.36);

      // Massive Forward Armored Prow Pylon & Docking Gate (x = +48..+84)
      drawPBRPart(P, meshBox, 64, 0, 0, 0, 0, 0, 26, 12.2, 24.5, 0, hull, stripe, 0.30, 0.34, 0, dmg, [0,0,0], 1.6, 1.4);
      drawPBRPart(P, meshBox, 64, 0, 0, 0, 0, 0, 26.8, 2.2, 25.4, 6, stripe, gold, 0.30, 0.32);
      drawPBRPart(P, meshCyl, 64, 0, 0, 0, 0, 0, 26, 14.8, 14.8, 5, shade, gold, 0.72, 0.34);
      drawPBRPart(P, meshTaper, 80, 0, 0, 0, 0, 0, 6.2, 13.8, 13.8, 0, hull, stripe, 0.30, 0.34);
      drawDockingPort3D(P, 83.2, 0, 0, 10.8, hull, gold);
      for (const sgn of [-1, 1]) {
        drawPBRPart(P, meshBox, 64, 0, sgn * 12.6, 0, -sgn * 0.08, 0, 20.5, 8.8, 1.6, 1, [0.44, 0.48, 0.54], stripe, 0.84, 0.32);
        for (const px of [57, 71]) drawPBRPart(P, meshBox, px, 0, sgn * 12.9, 0, 0, 0, 1.5, 11.4, 2.2, 2, gold, gold, 0.92, 0.24);
        drawStrut(P, 48, 0, sgn * 22, 68, 0, sgn * 10, 2.2, [0.58, 0.62, 0.68]);
        drawHandrail(P, 62, 6.8, sgn * 11.4, 22, gold, -1.2, -sgn * 0.4, 4);
      }

      // Aft Curved Propulsion Manifold Bar + 6 Heavy Bell Nozzles (flush at backD = 67.2!)
      drawPBRPart(P, meshBox, -56, 0, 0, 0, 0, 0, 12.5, 11.8, 72.0, 5, shade, hull, 0.80, 0.36);
      drawPBRPart(P, meshBox, -56, 6.1, 0, 0, 0, 0, 10.2, 0.9, 68.0, 6, stripe, gold, 0.32, 0.32);
      for (const ez of [-36.4, 36.4]) drawPBRPart(P, meshTaper, -56, 0, ez, 0, ez > 0 ? -Math.PI * 0.5 : Math.PI * 0.5, 0, 4.2, 11.4, 11.0, 1, [0.46, 0.50, 0.56], gold, 0.86, 0.30);
      drawPBRPart(P, meshCyl, -60.5, 0, 0, 0, Math.PI * 0.5, 0, 74.0, 4.6, 4.6, 1, [0.34, 0.38, 0.44], gold, 0.86, 0.32);
      for (const oz of [-30, -18, -6, 6, 18, 30]) {
        drawPBRPart(P, meshCyl, -59.5, 0, oz, 0, 0, 0, 3.8, 4.8, 4.8, 1, [0.46, 0.50, 0.56], gold, 0.88, 0.30);
        drawPBRPart(P, meshNozzle, -62.5, 0, oz, 0, 0, 0, 10.0, 7.8, 7.8, 5, [0.22, 0.25, 0.30], gold, 0.88, 0.30);
      }
      for (const sgn of [-1, 1]) {
        drawStrut(P, -44, 0, sgn * 32, -55, 0, sgn * 32, 2.4, [0.56, 0.60, 0.66]);
      }

      // 4 Giant Radial Solar Fan Arrays jutting out on rear & flank diagonal booms
      for (const sgn of [-1, 1]) {
        drawTruss3D(P, sgn * 50, sgn * 96, -12, 0, 5.2, [0.76, 0.80, 0.86]);
        drawSolarWing3D(P, -12, 1.8, sgn * 76, 56, 15.0, solarTilt, sc, sb, gold, dmg);
        drawSolarWing3D(P, -12, 1.8, sgn * 96, 44, 13.0, solarTilt, sc, sb, gold, dmg);
        // Rear flared ammonia radiator fins anchored directly to aft thruster manifold
        drawPBRPart(P, meshBox, -50, 0, sgn * 48, 0, -sgn * 0.28, 0, 18, 0.72, 24 * radScale, 4, [0.90, 0.93, 0.97], hull, 0.28, 0.32, heatR, 0, [0,0,0], 1.8, 1.8);
        drawStrut(P, -48, 0, sgn * 34, -50, 0, sgn * 46, 1.6, [0.68, 0.72, 0.78]);
      }

      // Outer ring bastion decks for weapons (100% solid & seated flush onto torus!)
      for (const sgn of [-1, 1]) {
        drawPBRPart(P, meshBox,  37, 4.8, sgn * 39, 0, -sgn * 0.78, 0, 13.0, 5.0, 12.0, 1, [0.38,0.42,0.48], hull, 0.86, 0.30);
        drawPBRPart(P, meshBox,  18, 4.8, sgn * 51, 0, -sgn * 0.34, 0, 13.0, 5.0, 11.5, 1, [0.38,0.42,0.48], hull, 0.86, 0.30);
        drawPBRPart(P, meshBox, -24, 4.8, sgn * 48, 0,  sgn * 0.45, 0, 12.5, 5.0, 11.5, 1, [0.38,0.42,0.48], hull, 0.86, 0.30);
        drawPBRPart(P, meshBox,  -6, 4.8, sgn * 53.5, 0, 0, 0, 12.5, 5.0, 11.5, 1, [0.38,0.42,0.48], hull, 0.86, 0.30);
        // Quad Missile Bays
        drawMissilePod3D(P,  18, 7.6, sgn * 51, ship.missile, stripe, gold, 0.76, hull);
        drawMissilePod3D(P,  -6, 7.6, sgn * 53.5, ship.missile2 || ship.missile, stripe, gold, 0.74, hull);
        // 4 Secondary Turrets
        drawSecondaryTurret3D(P,  37, 7.5, sgn * 39, secYaw, ship.secondary || 'sec_pulse', stripe, gold, hull, 0.48);
        drawSecondaryTurret3D(P, -24, 7.5, sgn * 48, secYaw, ship.secondary || 'sec_pulse', stripe, gold, hull, 0.48);
      }
      // Twin Heavy Main Turrets: Bow Pylon + Elevated Central Spire Crown!
      drawTurret3D(P, 61, 8.6, 0, turretYaw, ship.primary, ship.recoil, stripe, gold, heatR, 0.86, hull);
      drawTurret3D(P,  0, 15.2, 0, turretYaw, ship.primary, ship.recoil * 0.85, stripe, gold, heatR, 0.88, hull);
      drawDishAntenna(P, -36, 7.8, 0, 6.2, -0.4, 0.50, hull, gold, 3.0);

      // Ring-specific Utility Hardpoints (zero floating!)
      if (hasArmor) {
        for (const sgn of [-1, 1]) {
          drawPBRPart(P, meshBox, 71, 0, sgn * 15.5, 0, -sgn * 0.36, 0, 2.2, 9.5, 12.0, 0, hull, stripe, 0.34, 0.30);
          drawStrut(P, 66, 0, sgn * 9.5, 71, 0, sgn * 15.0, 1.5, [0.46, 0.50, 0.56]);
        }
      }
      if (hasCap) {
        for (const sgn of [-1, 1]) {
          drawPBRPart(P, meshBox, 0, 6.4, sgn * 25.5, 0, 0, 0, 10.5, 3.2, 5.2, 1, [0.34,0.38,0.44], hull, 0.86, 0.30);
          for (let i = 0; i < 3; i++) {
            drawPBRPart(P, meshCyl, -3.2 + i*3.2, 8.4, sgn * 25.5, 0, 0, Math.PI*0.5, 3.2, 2.0, 2.0, 0, hull, stripe, 0.34, 0.30);
            drawPBRPart(P, meshRing, -3.2 + i*3.2, 9.8, sgn * 25.5, 0, 0, Math.PI*0.5, 0.45, 2.2, 2.2, 7, [0,0,0],[0,0,0],0,0,0,0, [0.14,0.62,1.15]);
          }
        }
      }
      if (hasCiws) {
        const ciwsYaw = -turretYaw * 0.45 + Math.sin(timeNow * 1.4) * 0.55;
        for (const sgn of [-1, 1]) {
          const C = m4.create(), CL = m4.create();
          m4.fromTRS(CL, -46, 7.6, sgn * 26, 0, ciwsYaw, 0, 0.86, 0.86, 0.86);
          m4.mul(C, P, CL);
          drawPBRPart(C, meshCyl, 0, -0.5, 0, 0, 0, Math.PI*0.5, 2.4, 4.4, 4.4, 1, [0.34,0.38,0.44], hull, 0.88, 0.30);
          drawPBRPart(C, meshCupola, -0.2, 0.45, 0, 0, 0, 0, 4.6, 2.2, 4.2, 0, hull, stripe, 0.28, 0.34);
          drawPBRPart(C, meshCyl, -0.35, 3.0, 0, 0, 0, Math.PI*0.5, 2.2, 1.85, 1.85, 0, [0.88,0.90,0.93], stripe, 0.24, 0.30);
          for (const bz of [-0.55, 0.55]) drawPBRPart(C, meshCyl, 3.6, 1.45, bz, 0, 0, 0, 4.8, 0.46, 0.46, 1, [0.22,0.25,0.30], gold, 0.92, 0.22);
        }
      }
      if (hasReactor) {
        drawPBRPart(P, meshRing, 0, 14.5, 0, 0, 0, Math.PI*0.5, 1.8, 22.0, 22.0, 7, [0,0,0],[0,0,0],0,0,0,0, [0.20, 0.88, 1.55]);
      }
      if (hasFcs) {
        for (const sgn of [-1, 1]) {
          drawPBRPart(P, meshBox, 72, 6.2, sgn * 8.2, 0, -sgn * 0.45, 0.22, 1.6, 3.8, 5.2, 8, [0.10, 0.28, 0.42], gold, 0.92, 0.08);
        }
      }
      const stCN = Math.sin(timeNow * 5 + (ship.id || 0)) > 0.65 ? 2.6 : 0.45;
      drawPBRPart(P, meshSphere, -12, 5.5, -96, 0, 0, 0, 1.25, 1.25, 1.25, 7, [0,0,0],[0,0,0],0,0,0,0, [stCN, 0.14, 0.10]);
      drawPBRPart(P, meshSphere, -12, 5.5,  96, 0, 0, 0, 1.25, 1.25, 1.25, 7, [0,0,0],[0,0,0],0,0,0,0, [0.12, stCN, 0.32]);

    } else if (f.id === 'us_titan') {
      // === USA TITAN: ZEUS-T Twin-Keel Hollow Orbital Supercarrier / Drydock (152m long H-frame!) ===
      // Twin massive parallel flight-deck catamaran hulls at z = ±28
      for (const sgn of [-1, 1]) {
        const hz = sgn * 28;
        // Core armored carrier keel slab
        drawPBRPart(P, meshBox, 0, 0, hz, 0, 0, 0, 148, 13.8, 22.0, 0, hull, stripe, 0.30, 0.34, 0, dmg, [0,0,0], 4.2, 1.6);
        drawPBRPart(P, meshBox, 0, 7.2, hz, 0, 0, 0, 144, 0.9, 19.6, 1, [0.22, 0.26, 0.32], gold, 0.84, 0.36, 0, 0, [0,0,0], 4.0, 1.2);
        // Amber & white orbital runway centerline strips
        for (let rx = -58; rx <= 58; rx += 14) {
          drawPBRPart(P, meshBox, rx, 7.75, hz, 0, 0, 0, 7.5, 0.18, 0.95, 2, gold, gold, 0.90, 0.26);
        }
        // Segmented naval-aerospace shoulder bays framed with brushed-steel pilasters & amber trim
        drawPBRPart(P, meshBox,  24, 0, hz + sgn * 11.2, 0, 0, 0, 28, 10.6, 0.85, 1, [0.34, 0.38, 0.44], stripe, 0.84, 0.32);
        for (const bx of [15, 24, 33]) {
          drawPBRPart(P, meshBox, bx, 0, hz + sgn * 11.55, 0, 0, 0, 7.2, 7.4, 0.65, 6, stripe, gold, 0.26, 0.30);
        }
        drawPBRPart(P, meshBox, -28, 0, hz + sgn * 11.2, 0, 0, 0, 34, 10.6, 0.85, 1, [0.34, 0.38, 0.44], gold, 0.84, 0.32);
        for (const bx of [-39, -28, -17]) {
          drawPBRPart(P, meshBox, bx, 0, hz + sgn * 11.55, 0, 0, 0, 9.0, 7.8, 0.65, 2, gold, gold, 0.95, 0.24);
        }
        drawPBRPart(P, meshBox, 0, -4.8, hz + sgn * 11.35, 0, 0, 0, 142, 1.1, 0.95, 2, gold, gold, 0.88, 0.26);
        // Forward runway guide lights leading into prow launch bays
        for (const lx of [64, 68, 72]) drawPBRPart(P, meshBox, lx, 7.8, hz, 0, 0, 0, 2.2, 0.22, 6.2, 7, [0,0,0],[0,0,0],0,0,0,0, [1.25, 0.86, 0.24]);
        // Beveled forward flight-deck prow wedge + docking hangar port
        drawPBRPart(P, meshTaper, 77.5, -0.5, hz, 0, 0, 0, 8.5, 16.5, 12.2, 5, shade, stripe, 0.76, 0.34);
        drawDockingPort3D(P, 81.8, -0.5, hz, 8.8, hull, gold);
        // Outer perimeter handrails
        drawHandrail(P, 0, 8.4, hz + sgn * 9.8, 122, gold, -1.0, 0, 8);
        // 3 colossal bell nozzles per stern hull (6 total, flush at backD = 85.15!)
        drawPBRPart(P, meshBox, -75.5, 0, hz, 0, 0, 0, 5.2, 12.8, 22.8, 5, [0.30,0.34,0.40], gold, 0.86, 0.34);
        for (const noff of [-8, 0, 8]) {
          drawPBRPart(P, meshCyl, -76.5, 0, hz + noff, 0, 0, 0, 3.8, 4.8, 4.8, 1, [0.46, 0.50, 0.56], gold, 0.88, 0.30);
          drawPBRPart(P, meshNozzle, -80.2, 0, hz + noff, 0, 0, 0, 10.5, 8.2, 8.2, 5, [0.22,0.25,0.30], gold, 0.88, 0.30);
        }
        // Outrigger heavy truss booms + 8 giant copper-gold SAW solar sails (4 per side!)
        drawTruss3D(P, sgn * 38, sgn * 84, -46, 0, 5.4, [0.78, 0.82, 0.87]);
        drawTruss3D(P, sgn * 38, sgn * 84,  18, 0, 5.4, [0.78, 0.82, 0.87]);
        drawSolarWing3D(P, -46, 1.8, sgn * 64, 56, 14.5, solarTilt, sc, sb, gold, dmg);
        drawSolarWing3D(P, -46, 1.8, sgn * 82, 52, 13.5, solarTilt, sc, sb, gold, dmg);
        drawSolarWing3D(P,  18, 1.8, sgn * 64, 52, 13.8, -solarTilt, sc, sb, gold, dmg);
        drawSolarWing3D(P,  18, 1.8, sgn * 82, 46, 12.8, -solarTilt, sc, sb, gold, dmg);
        // Giant aft ammonia radiator sheets
        drawPBRPart(P, meshBox, -66, 0, sgn * 50, 0, 0, 0, 16, 0.72, 22 * radScale, 4, [0.92,0.94,0.98], hull, 0.24, 0.32, heatR, 0, [0,0,0], 1.8, 1.8);
        drawStrut(P, -66, 0, sgn * 38, -66, 0, sgn * 48, 1.6, [0.70, 0.74, 0.80]);
      }

      // 3 Massive Overhead Steel Arch Gantries spanning the Hollow Central Launch Canyon!
      for (const gx of [-46, 0, 44]) {
        drawPBRPart(P, meshBox, gx, 8.8, 0, 0, 0, 0, 18.0, 5.8, 56.0, 1, [0.36, 0.40, 0.46], stripe, 0.84, 0.32);
        drawPBRPart(P, meshBox, gx, 12.2, 0, 0, 0, 0, 16.5, 1.2, 34.0, 0, hull, stripe, 0.32, 0.32);
        for (const sgn of [-1, 1]) {
          drawStrut(P, gx, 8.8, sgn * 24, gx, 2.5, sgn * 28, 3.2, [0.46, 0.50, 0.56]);
        }
      }
      // Subtle lower drydock cross-keel truss deep inside the canyon
      for (const kx of [-58, -24, 22, 58]) {
        drawPBRPart(P, meshBox, kx, -5.8, 0, 0, 0, 0, 4.8, 2.6, 36.0, 1, [0.48, 0.52, 0.58], gold, 0.84, 0.32);
      }

      // Iconic Asymmetric Starboard Carrier Island Superstructure (stepped NASA/Navy control tower!)
      drawPBRPart(P, meshBox, 6, 12.4, 32, 0, 0, 0, 31.0, 10.2, 12.8, 0, hull, stripe, 0.32, 0.32, 0, dmg, [0,0,0], 1.4, 1.2);
      drawPBRPart(P, meshBox, 6, 11.2, 32, 0, 0, 0, 31.6, 1.6, 13.4, 6, stripe, gold, 0.30, 0.30);
      for (const px of [-6, 6, 18]) drawPBRPart(P, meshBox, px, 12.4, 38.6, 0, 0, 0, 1.6, 10.4, 1.2, 1, [0.42, 0.46, 0.52], gold, 0.86, 0.30);
      drawPBRPart(P, meshBox, 8, 18.2, 32, 0, 0, 0, 21.0, 2.4, 11.4, 1, [0.42, 0.46, 0.52], stripe, 0.86, 0.30);
      drawPBRPart(P, meshBox, 8, 20.6, 32, 0, 0, 0, 16.4, 3.6, 10.2, 8, [0.08, 0.22, 0.36], gold, 0.92, 0.06);
      drawPBRPart(P, meshBox, 16.4, 20.6, 32, 0, 0, 0, 0.45, 0.85, 8.8, 7, [0,0,0],[0,0,0],0,0,0,0, [1.2, 0.88, 0.36]);
      drawPBRPart(P, meshCyl, 6, 23.2, 32, 0, 0, Math.PI * 0.5, 2.4, 8.4, 8.4, 1, [0.34,0.38,0.44], gold, 0.86, 0.30);
      drawDishAntenna(P,  2, 23.6, 32, 5.4, 0.35, 0.55, hull, gold, 3.2);
      drawDishAntenna(P, 12, 21.8, 32, 4.0, -0.4, 0.50, hull, gold, 2.8);

      // 4 Secondary Turrets flush on twin carrier flight decks
      for (const sgn of [-1, 1]) {
        drawSecondaryTurret3D(P,  62, 8.0, sgn * 28, secYaw, ship.secondary || 'sec_flak', stripe, gold, hull, 0.48);
        drawSecondaryTurret3D(P, -22, 8.0, sgn * 28, secYaw, ship.secondary || 'sec_flak', stripe, gold, hull, 0.48);
        // Quad Missile Bays recessed on forward & mid carrier decks
        drawMissilePod3D(P, 32, 7.9, sgn * 28, ship.missile, stripe, gold, 0.76, hull);
        drawMissilePod3D(P, -6, 7.9, sgn * 28, ship.missile2 || ship.missile, stripe, gold, 0.74, hull);
      }
      // Twin Heavy Main Turrets perched atop the Forward & Aft Overhead Gantry Citadels!
      drawTurret3D(P,  44, 13.0, 0, turretYaw, ship.primary, ship.recoil, stripe, gold, heatR, 0.88, hull);
      drawTurret3D(P, -46, 13.0, 0, turretYaw, ship.primary, ship.recoil * 0.85, stripe, gold, heatR, 0.88, hull);

      // Utility Hardpoints anchored flush onto carrier decks & center gantry
      if (hasArmor) {
        for (const sgn of [-1, 1]) {
          drawPBRPart(P, meshBox, 74, 1.5, sgn * 41, 0, -sgn * 0.25, 0, 2.2, 9.6, 12.2, 0, hull, stripe, 0.34, 0.30);
          drawStrut(P, 68, 1.5, sgn * 36, 74, 1.5, sgn * 40.5, 1.5, [0.46,0.50,0.56]);
        }
      }
      if (hasCap) {
        for (const sgn of [-1, 1]) {
          drawPBRPart(P, meshBox, 0, 13.4, sgn * 14, 0, 0, 0, 12.0, 2.8, 5.2, 1, [0.34,0.38,0.44], hull, 0.86, 0.30);
          for (let i = 0; i < 4; i++) {
            drawPBRPart(P, meshCyl, -4.2 + i*2.8, 15.2, sgn * 14, 0, 0, Math.PI*0.5, 3.0, 1.9, 1.9, 0, hull, stripe, 0.34, 0.30);
            drawPBRPart(P, meshRing, -4.2 + i*2.8, 16.5, sgn * 14, 0, 0, Math.PI*0.5, 0.42, 2.1, 2.1, 7, [0,0,0],[0,0,0],0,0,0,0, [0.14,0.62,1.15]);
          }
        }
      }
      if (hasCiws) {
        const ciwsYaw = -turretYaw * 0.45 + Math.sin(timeNow * 1.4) * 0.55;
        for (const sgn of [-1, 1]) {
          const C = m4.create(), CL = m4.create();
          m4.fromTRS(CL, -60, 8.2, sgn * 28, 0, ciwsYaw, 0, 0.86, 0.86, 0.86);
          m4.mul(C, P, CL);
          drawPBRPart(C, meshCyl, 0, -0.5, 0, 0, 0, Math.PI*0.5, 2.4, 4.4, 4.4, 1, [0.34,0.38,0.44], hull, 0.88, 0.30);
          drawPBRPart(C, meshCupola, -0.2, 0.45, 0, 0, 0, 0, 4.6, 2.2, 4.2, 0, hull, stripe, 0.28, 0.34);
          for (const bz of [-0.55, 0.55]) drawPBRPart(C, meshCyl, 3.6, 1.45, bz, 0, 0, 0, 4.8, 0.46, 0.46, 1, [0.22,0.25,0.30], gold, 0.92, 0.22);
        }
      }
      if (hasReactor) {
        drawPBRPart(P, meshCyl, 0, 13.8, 0, 0, 0, Math.PI*0.5, 3.0, 12.2, 12.2, 1, [0.34,0.38,0.44], hull, 0.88, 0.30);
        drawPBRPart(P, meshRing, 0, 15.6, 0, 0, 0, Math.PI*0.5, 1.6, 12.8, 12.8, 2, gold, gold, 0.95, 0.22);
        drawPBRPart(P, meshCyl, 0, 15.6, 0, 0, 0, Math.PI*0.5, 1.4, 8.6, 8.6, 7, [0,0,0],[0,0,0],0,0,0,0, [0.22,0.92,1.55]);
      }
      if (hasFcs) {
        for (const sgn of [-1, 1]) {
          drawPBRPart(P, meshBox, 52, 12.8, sgn * 22, 0, -sgn * 0.45, 0.20, 1.6, 3.8, 5.4, 8, [0.10, 0.28, 0.42], gold, 0.92, 0.08);
        }
      }
      const stUS = Math.sin(timeNow * 5 + (ship.id || 0)) > 0.65 ? 2.6 : 0.45;
      drawPBRPart(P, meshSphere, 18, 4.8, -84, 0, 0, 0, 1.25, 1.25, 1.25, 7, [0,0,0],[0,0,0],0,0,0,0, [stUS, 0.14, 0.10]);
      drawPBRPart(P, meshSphere, 18, 4.8,  84, 0, 0, 0, 1.25, 1.25, 1.25, 7, [0,0,0],[0,0,0],0,0,0,0, [0.12, stUS, 0.32]);

    } else if (f.id === 'ru_titan') {
      // === RUSSIA TITAN: TSAR-T Brutalist Cruciform Pyramid Nuclear Fortress (super-firing keep + 6 gold tank cage!) ===
      // Massive central stepped octagonal armored nuclear citadel
      drawPBRPart(P, meshOcta, -6, 0, 0, 0, 0, 0, 62, 32.0, 32.0, 5, shade, stripe, 0.78, 0.40, 0, dmg, [0,0,0], 2.2, 2.2);
      drawPBRPart(P, meshBox, -6, 7.6, 0, 0, 0, 0, 48, 9.6, 34.0, 0, hull, stripe, 0.42, 0.38, 0, dmg, [0,0,0], 2.2, 1.8);
      // Towering central super-firing command keep (y = +12..+20)
      drawPBRPart(P, meshBox, -12, 14.5, 0, 0, 0, 0, 28, 8.8, 22.0, 5, shade, stripe, 0.78, 0.38);
      drawPBRPart(P, meshCyl, -12, 12.2, 0, 0, 0, Math.PI * 0.5, 2.0, 22.8, 22.8, 6, stripe, gold, 0.34, 0.32);

      // Brutal Twin Heavy Broadside Cruciform Wing-Wedge Bastions extending to z = ±58!
      for (const sgn of [-1, 1]) {
        drawPBRPart(P, meshBox, -2, 0, sgn * 36, 0, -sgn * 0.14, 0, 54, 15.0, 44.0, 0, hull, stripe, 0.44, 0.38, 0, dmg, [0,0,0], 2.2, 1.8);
        drawPBRPart(P, meshBox,  2, 0, sgn * 56, 0, -sgn * 0.22, 0, 34, 11.4, 14.0, 5, shade, stripe, 0.78, 0.40);
        // Sloped front glacis bumper plates + crimson identification stripes
        drawPBRPart(P, meshBox, 24, 0, sgn * 34, 0, -sgn * 0.28, 0.32, 10, 11.6, 36.0, 6, stripe, gold, 0.34, 0.34);
        // Industrial dorsal deck hardware: raised armor spine, cryo pipes, louver vents & caution trim
        drawPBRPart(P, meshBox, -4, 7.9, sgn * 34, 0, -sgn * 0.14, 0, 46, 0.9, 6.2, 1, [0.36, 0.40, 0.36], stripe, 0.84, 0.36);
        drawPBRPart(P, meshBox, -4, 8.45, sgn * 34, 0, -sgn * 0.14, 0, 40, 0.35, 1.8, 6, stripe, gold, 0.34, 0.32);
        for (const ox of [-16, -4, 8]) {
          drawPBRPart(P, meshBox, ox, 7.75, sgn * 26, 0, -sgn * 0.14, 0, 8.5, 0.55, 6.8, 5, [0.24, 0.27, 0.24], hull, 0.80, 0.38);
          drawPBRPart(P, meshBox, ox, 7.75, sgn * 44, 0, -sgn * 0.14, 0, 8.5, 0.55, 6.8, 5, [0.24, 0.27, 0.24], hull, 0.80, 0.38);
        }
        drawPBRPart(P, meshCyl, -6, 8.4, sgn * 22, 0, 0, 0, 40, 1.55, 1.55, 2, gold, gold, 0.90, 0.28);
        drawPBRPart(P, meshCyl, -6, 8.4, sgn * 49, 0, 0, 0, 32, 1.35, 1.35, 1, [0.58, 0.62, 0.56], stripe, 0.86, 0.30);
        drawHandrail(P, -2, 8.2, sgn * 52, 34, gold, -1.0, -sgn * 0.4, 6);
        // Rear ruggedized dark-sapphire armored solar wings
        drawTruss3D(P, sgn * 48, sgn * 78, -32, 0, 5.2, [0.56, 0.60, 0.54]);
        drawSolarWing3D(P, -32, 1.6, sgn * 64, 46, 13.0, solarTilt, sc, sb, gold, dmg);
        drawPBRPart(P, meshBox, -48, 0, sgn * 42, 0, 0, 0, 18, 0.78, 18 * radScale, 4, [0.85,0.87,0.83], hull, 0.25, 0.38, heatR, 0, [0,0,0], 1.6, 1.4);
      }

      // Twin Massive Forward Armored Ram-Prow Breakers jutting to x = +74
      for (const sgn of [-1, 1]) {
        drawPBRPart(P, meshBox, 48, 0, sgn * 16, 0, -sgn * 0.16, 0, 44, 14.2, 15.0, 5, shade, stripe, 0.78, 0.38);
        drawPBRPart(P, meshTaper, 72, 0, sgn * 13.5, 0, 0, 0, 8.0, 13.2, 13.2, 1, [0.46,0.50,0.44], stripe, 0.84, 0.34);
        drawPBRPart(P, meshBox, 54, 0, sgn * 24.5, 0, -sgn * 0.16, 0, 32, 8.2, 2.2, 6, stripe, gold, 0.34, 0.34);
      }
      // Deeply recessed central bow armored docking citadel
      drawPBRPart(P, meshSphere, 44, 0, 0, 0, 0, 0, 13.8, 13.8, 13.8, 0, hull, stripe, 0.38, 0.38, 0, dmg);
      drawPBRPart(P, meshRing, 46, 0, 0, 0, 0, 0, 3.8, 28.4, 28.4, 6, stripe, gold, 0.35, 0.30);
      drawDockingPort3D(P, 57.6, 0, 0, 11.4, hull, gold);

      // Massive Aft Heavy Engineering Block + 6 Colossal Bell Nozzles (flush at backD = 78.15!)
      drawPBRPart(P, meshBox, -52, 0, 0, 0, 0, 0, 36, 20.0, 58.0, 5, shade, stripe, 0.78, 0.40, 0, dmg);
      drawPBRPart(P, meshCyl, -68.5, 0, 0, 0, Math.PI * 0.5, 0, 58.0, 5.2, 5.2, 1, [0.34, 0.37, 0.34], gold, 0.86, 0.32);
      for (const oz of [-24, -14, -4.5, 4.5, 14, 24]) {
        drawPBRPart(P, meshCyl, -69.5, 0, oz, 0, 0, 0, 3.8, 5.2, 5.2, 1, [0.46, 0.50, 0.44], gold, 0.88, 0.30);
        drawPBRPart(P, meshNozzle, -72.8, 0, oz, 0, 0, 0, 11.4, 8.6, 8.6, 5, [0.22,0.24,0.22], gold, 0.88, 0.32);
      }
      // Cluster of 6 Oversized Gold Spherical LH2/NTR Fuel Tanks cradled in steel cage!
      for (const tx of [-38, -50]) for (const tz of [-24, 24]) {
        drawStrut(P, tx, 11.5, tz, tx, 6.2, tz * 0.78, 2.4, [0.46,0.50,0.44]);
        drawPBRPart(P, meshSphere, tx, 12.2, tz, 0, 0, 0, 5.6, 5.6, 5.6, 2, gold, gold, 0.94, 0.26);
      }
      for (const tz of [-11, 11]) {
        drawStrut(P, -46, 12.8, tz, -46, 7.2, tz, 2.4, [0.46,0.50,0.44]);
        drawPBRPart(P, meshSphere, -46, 13.6, tz, 0, 0, 0, 5.4, 5.4, 5.4, 2, gold, gold, 0.94, 0.26);
        drawStrut(P, -46, 12.6, tz, -25, 12.6, tz * 0.85, 1.5, [0.58,0.62,0.56]);
      }
      for (const sgn of [-1, 1]) {
        drawStrut(P, -38, 12.2, sgn * 24, -50, 12.2, sgn * 24, 1.5, [0.58,0.62,0.56]);
        drawStrut(P, -38, 12.2, sgn * 24, -46, 13.2, sgn * 11, 1.4, [0.58,0.62,0.56]);
      }

      // Quad Missile Bays recessed into broadside glacis wings
      for (const sgn of [-1, 1]) {
        drawMissilePod3D(P, 20, 7.8, sgn * 34, ship.missile, stripe, gold, 0.78, hull);
        drawMissilePod3D(P, 46, 7.4, sgn * 16, ship.missile2 || ship.missile, stripe, gold, 0.76, hull);
        // 4 Secondary Turrets atop broadside wedge bastions
        drawSecondaryTurret3D(P,   6, 7.8, sgn * 48, secYaw, ship.secondary || 'sec_rail', stripe, gold, hull, 0.50);
        drawSecondaryTurret3D(P, -22, 7.8, sgn * 44, secYaw, ship.secondary || 'sec_rail', stripe, gold, hull, 0.50);
      }
      // Twin SUPER-FIRING Heavy Main Turrets (low bow glacis + towering central keep!)
      drawTurret3D(P,  26, 12.6, 0, turretYaw, ship.primary, ship.recoil, stripe, gold, heatR, 0.88, hull);
      drawTurret3D(P, -12, 19.6, 0, turretYaw, ship.primary, ship.recoil * 0.85, stripe, gold, heatR, 0.90, hull);
      drawDishAntenna(P, -28, 19.2, -6.5, 4.8, -0.5, 0.50, hull, gold, 2.8);
      drawDishAntenna(P, -28, 19.2,  6.5, 4.8,  0.5, 0.50, hull, gold, 2.8);

      // Utility Hardpoints anchored flush onto RU fortress decks
      if (hasArmor) {
        for (const sgn of [-1, 1]) {
          drawPBRPart(P, meshBox, 64, 0, sgn * 25.0, 0, -sgn * 0.30, 0, 2.6, 11.2, 13.8, 0, hull, stripe, 0.38, 0.32);
          drawStrut(P, 58, 0, sgn * 18.0, 64, 0, sgn * 24.5, 1.8, [0.46,0.50,0.44]);
        }
      }
      if (hasCap) {
        for (const sgn of [-1, 1]) {
          drawPBRPart(P, meshBox, -6, 12.6, sgn * 13.5, 0, 0, 0, 11.5, 3.0, 4.8, 1, [0.34,0.38,0.34], hull, 0.86, 0.32);
          for (let i = 0; i < 4; i++) {
            drawPBRPart(P, meshCyl, -10 + i*2.7, 14.4, sgn * 13.5, 0, 0, Math.PI*0.5, 2.8, 1.85, 1.85, 0, hull, stripe, 0.34, 0.32);
            drawPBRPart(P, meshRing, -10 + i*2.7, 15.6, sgn * 13.5, 0, 0, Math.PI*0.5, 0.40, 2.0, 2.0, 7, [0,0,0],[0,0,0],0,0,0,0, [0.14,0.62,1.15]);
          }
        }
      }
      if (hasCiws) {
        const ciwsYaw = -turretYaw * 0.45 + Math.sin(timeNow * 1.4) * 0.55;
        for (const sgn of [-1, 1]) {
          const C = m4.create(), CL = m4.create();
          m4.fromTRS(CL, -60, 10.6, sgn * 18, 0, ciwsYaw, 0, 0.88, 0.88, 0.88);
          m4.mul(C, P, CL);
          drawPBRPart(C, meshCyl, 0, -0.5, 0, 0, 0, Math.PI*0.5, 2.4, 4.4, 4.4, 1, [0.34,0.38,0.34], hull, 0.88, 0.30);
          drawPBRPart(C, meshCupola, -0.2, 0.45, 0, 0, 0, 0, 4.6, 2.2, 4.2, 0, hull, stripe, 0.28, 0.34);
          for (const bz of [-0.55, 0.55]) drawPBRPart(C, meshCyl, 3.6, 1.45, bz, 0, 0, 0, 4.8, 0.46, 0.46, 1, [0.22,0.25,0.30], gold, 0.92, 0.22);
        }
      }
      if (hasReactor) {
        drawPBRPart(P, meshCyl, -58, 11.4, 0, 0, 0, Math.PI*0.5, 4.6, 13.6, 13.6, 1, [0.34,0.37,0.34], stripe, 0.88, 0.30);
        drawPBRPart(P, meshCyl, -58, 13.8, 0, 0, 0, Math.PI*0.5, 1.6, 14.2, 14.2, 2, gold, gold, 0.95, 0.22);
        drawPBRPart(P, meshCyl, -58, 14.2, 0, 0, 0, Math.PI*0.5, 1.2, 9.6, 9.6, 7, [0,0,0],[0,0,0],0,0,0,0, [0.22,0.92,1.55]);
        for (let ri = 0; ri < 6; ri++) {
          const ra = (ri / 6) * Math.PI * 2;
          drawPBRPart(P, meshBox, -58 + Math.cos(ra) * 6.8, 12.6, Math.sin(ra) * 6.8, 0, -ra, 0, 1.6, 5.2, 1.4, 5, [0.46, 0.50, 0.44], gold, 0.84, 0.34);
        }
      }
      if (hasFcs) {
        for (const sgn of [-1, 1]) {
          drawPBRPart(P, meshBox, 10, 14.5, sgn * 11.4, 0, -sgn * 0.45, 0.22, 1.6, 3.8, 5.4, 8, [0.10, 0.28, 0.42], gold, 0.92, 0.08);
        }
      }
      const stRU = Math.sin(timeNow * 5 + (ship.id || 0)) > 0.65 ? 2.6 : 0.45;
      drawPBRPart(P, meshSphere, -32, 4.8, -76, 0, 0, 0, 1.25, 1.25, 1.25, 7, [0,0,0],[0,0,0],0,0,0,0, [stRU, 0.14, 0.10]);
      drawPBRPart(P, meshSphere, -32, 4.8,  76, 0, 0, 0, 1.25, 1.25, 1.25, 7, [0,0,0],[0,0,0],0,0,0,0, [0.12, stRU, 0.32]);

    } else if (f.id === 'eu_titan') {
      // === EUROPE TITAN: ATHENA-T Sleek 172m Swept Manta-Delta Trident Research Dreadnought ===
      // Ultra-long needle central fuselage spine (x = -74 .. +94!)
      drawPBRPart(P, meshCyl, 4, 0, 0, 0, 0, 0, 152, 13.8, 13.8, 0, hull, stripe, 0.38, 0.26, 0, dmg, [0,0,0], 4.8, 2.0);
      drawModuleFlanges(P, 4, 0, 0, 148, 14.2, [0.80,0.84,0.90], stripe, 10);
      drawPBRPart(P, meshCyl, 28, 0, 0, 0, 0, 0, 9.0, 14.6, 14.6, 6, stripe, gold, 0.32, 0.28);
      drawPBRPart(P, meshCyl, -20, 0, 0, 0, 0, 0, 7.6, 14.6, 14.6, 6, stripe, gold, 0.32, 0.28);
      // Tapered optical-lance bow spire + observatory glass ring + precision docking needle
      drawPBRPart(P, meshCone, 86, 0, 0, 0, 0, 0, 16.0, 13.6, 13.6, 0, hull, stripe, 0.42, 0.24);
      drawPBRPart(P, meshCyl, 74, 0, 0, 0, 0, 0, 4.2, 14.4, 14.4, 8, [0.06, 0.20, 0.36], gold, 0.94, 0.05);
      drawPBRPart(P, meshCyl, 95, 0, 0, 0, 0, 0, 8.0, 2.2, 2.2, 1, [0.78,0.82,0.88], gold, 0.92, 0.20);
      drawPBRPart(P, meshSphere, 99.5, 0, 0, 0, 0, 0, 1.4, 1.4, 1.4, 7, [0,0,0],[0,0,0],0,0,0,0, [0.35, 1.15, 1.75]);

      // Twin central spine aft nozzles (flush at backD = 83.3!)
      drawPBRPart(P, meshCyl, -72.8, 0, 0, 0, 0, 0, 3.0, 13.0, 13.0, 1, [0.34,0.38,0.44], gold, 0.86, 0.30);
      for (const oz of [-5.4, 5.4]) {
        drawPBRPart(P, meshCyl, -74.5, 0, oz, 0, 0, 0, 3.4, 4.4, 4.4, 1, [0.46,0.50,0.56], gold, 0.88, 0.28);
        drawPBRPart(P, meshNozzle, -78.2, 0, oz, 0, 0, 0, 10.8, 8.0, 8.0, 5, [0.24,0.28,0.34], gold, 0.88, 0.28);
      }

      // Swept Manta-Delta Wing Blades + Outboard Needle Nacelles + Wing-Root Boosters!
      for (const sgn of [-1, 1]) {
        // Layered swept trapezoidal brushed-aluminum delta wing from z=0 to z=±74
        const wingSlices = [
          { z: 14, x: -4,  len: 86, w: 16, col: hull, m: 1 },
          { z: 27, x: -12, len: 74, w: 14, col: [0.76,0.80,0.86], m: 1 },
          { z: 42, x: -24, len: 60, w: 18, col: sc, m: 3 },
          { z: 58, x: -34, len: 46, w: 16, col: sc, m: 3 },
          { z: 71, x: -44, len: 28, w: 10, col: hull, m: 0, tip: true }
        ];
        for (const ws of wingSlices) {
          const thk = ws.m === 3 ? 0.55 : ws.tip ? 1.15 : 2.4;
          drawPBRPart(P, meshBox, ws.x, 0, sgn * ws.z, 0, -sgn * 0.20, 0, ws.len, thk, ws.w, ws.m, ws.col, ws.m === 3 ? sb : stripe, ws.m === 3 ? 0.34 : ws.tip ? 0.42 : 0.46, ws.m === 3 ? 0.14 : 0.26, 0, ws.m === 3 ? dmg : 0, [0,0,0], 2.2, 1.4);
        }
        // Sleek swept aerodynamic wingtip stabilizer fin
        drawPBRPart(P, meshBox, -44, 2.2, sgn * 74.5, sgn * 0.16, -sgn * 0.22, 0, 22, 4.4, 0.9, 0, hull, stripe, 0.42, 0.26);
        drawPBRPart(P, meshBox, -44, 4.5, sgn * 74.9, sgn * 0.16, -sgn * 0.22, 0, 20, 0.65, 1.1, 2, gold, gold, 0.92, 0.22);
        // Leading-edge gleaming gold titanium airfoil spar locking all wing slices rigidly!
        drawStrut(P,  36, 0, sgn * 8, -32, 0, sgn * 76, 2.2, gold);
        drawStrut(P, -44, 0, sgn * 8, -58, 0, sgn * 72, 1.8, [0.70,0.74,0.80]);
        // Sleek swept radiator fins nestled into rear inner delta
        drawPBRPart(P, meshBox, -50, 1.2, sgn * 22, 0, -sgn * 0.26, 0, 26, 0.60, 16 * radScale, 4, [0.91,0.94,0.98], hull, 0.26, 0.32, heatR, 0, [0,0,0], 1.8, 1.6);

        // Outboard Sleek Needle Nacelle (z = ±36, tapered both ends!)
        const nz = sgn * 36;
        drawPBRPart(P, meshCyl, -2, 0, nz, 0, 0, 0, 92, 11.4, 11.4, 0, hull, stripe, 0.38, 0.26, 0, dmg, [0,0,0], 3.2, 1.8);
        drawModuleFlanges(P, -2, 0, nz, 90, 11.7, [0.80,0.84,0.90], stripe, 6);
        drawPBRPart(P, meshCyl, 22, 0, nz, 0, 0, 0, 6.4, 12.0, 12.0, 6, stripe, gold, 0.32, 0.28);
        drawPBRPart(P, meshCone, 52, 0, nz, 0, 0, 0, 16.0, 11.2, 11.2, 0, hull, stripe, 0.40, 0.24);
        drawPBRPart(P, meshCyl, -48.5, 0, nz, 0, 0, 0, 3.0, 9.6, 9.6, 1, [0.34,0.38,0.44], gold, 0.86, 0.30);
        drawPBRPart(P, meshNozzle, -52.2, 0, nz, 0, 0, 0, 9.8, 7.6, 7.6, 5, [0.24,0.28,0.34], gold, 0.88, 0.28);
        // Wing-root auxiliary propulsion booster at z = ±19 (with sleek cone fairing, flush at backD = 63.65!)
        drawPBRPart(P, meshCyl, -38, 0, sgn * 19, 0, 0, 0, 38, 8.2, 8.2, 0, hull, stripe, 0.42, 0.28);
        drawPBRPart(P, meshCyl, -20.5, 0, sgn * 19, 0, 0, 0, 3.0, 8.6, 8.6, 6, stripe, gold, 0.34, 0.28);
        drawPBRPart(P, meshCone, -14.8, 0, sgn * 19, 0, 0, 0, 8.8, 8.1, 8.1, 0, hull, stripe, 0.42, 0.26);
        drawPBRPart(P, meshNozzle, -59.8, 0, sgn * 19, 0, 0, 0, 8.2, 6.2, 6.2, 5, [0.24,0.28,0.34], gold, 0.88, 0.28);
        // Forward swept canard blades near bow!
        drawPBRPart(P, meshBox, 56, 0, sgn * 16, 0, -sgn * 0.42, 0, 22, 1.4, 18, 0, hull, stripe, 0.44, 0.26);
        drawStrut(P, 62, 0, sgn * 6, 48, 0, sgn * 26, 1.4, [0.76,0.80,0.86]);
        drawHandrail(P, -2, 3.8, sgn * 41.8, 44, gold, -0.85, -sgn * 1.4, 7);

        // Articulated ERA robotic servicing arms mounted along forward wing bridges
        const armYaw = turretYaw * 0.28 + sgn * -0.55;
        const A1 = m4.create(), A1L = m4.create(), A2 = m4.create(), A2L = m4.create();
        m4.fromTRS(A1L, 38, 4.6, sgn * 20, 0, -armYaw, 0.14, 1, 1, 1);
        m4.mul(A1, P, A1L);
        drawPBRPart(A1, meshSphere, 0, 0, 0, 0, 0, 0, 2.2, 2.2, 2.2, 6, stripe, gold, 0.4, 0.28);
        drawPBRPart(A1, meshBox, 7.2, 0, 0, 0, 0, 0, 14.4, 1.35, 1.35, 0, [0.92,0.95,0.98], stripe, 0.4, 0.28);
        m4.fromTRS(A2L, 14.4, 0, 0, 0, sgn * 0.80, -0.22, 1, 1, 1);
        m4.mul(A2, A1, A2L);
        drawPBRPart(A2, meshSphere, 0, 0, 0, 0, 0, 0, 1.5, 1.5, 1.5, 2, gold, gold, 0.94, 0.24);
        drawPBRPart(A2, meshBox, 6.0, 0, 0, 0, 0, 0, 12.0, 1.15, 1.15, 0, [0.92,0.95,0.98], stripe, 0.4, 0.28);
        drawPBRPart(A2, meshCyl, 12.0, 0, 0, 0, 0, 0, 1.4, 1.7, 1.7, 1, [0.76,0.80,0.86], gold, 0.9, 0.24);
      }

      // Quad Missile Bays recessed cleanly on thick inner wing roots
      for (const sgn of [-1, 1]) {
        drawMissilePod3D(P,   6, 3.0, sgn * 18.5, ship.missile, stripe, gold, 0.78, hull);
        drawMissilePod3D(P, -16, 3.0, sgn * 18.5, ship.missile2 || ship.missile, stripe, gold, 0.76, hull);
        // 4 Secondary Turrets flush atop outboard needle nacelles
        drawSecondaryTurret3D(P,  22, 6.0, sgn * 36, secYaw, ship.secondary || 'sec_emp', stripe, gold, hull, 0.48);
        drawSecondaryTurret3D(P, -22, 6.0, sgn * 36, secYaw, ship.secondary || 'sec_emp', stripe, gold, hull, 0.48);
      }
      // Twin Heavy Main Turrets perched on sculpted dorsal spine barbettes!
      drawPBRPart(P, meshBox,  28, 4.8, 0, 0, 0, 0, 18.0, 4.4, 14.0, 1, [0.30,0.35,0.42], stripe, 0.86, 0.28);
      drawTurret3D(P,  28, 7.6, 0, turretYaw, ship.primary, ship.recoil, stripe, gold, heatR, 0.86, hull);
      drawPBRPart(P, meshBox, -26, 5.8, 0, 0, 0, 0, 18.0, 6.4, 14.0, 1, [0.30,0.35,0.42], stripe, 0.86, 0.28);
      drawTurret3D(P, -26, 9.6, 0, turretYaw, ship.primary, ship.recoil * 0.85, stripe, gold, heatR, 0.88, hull);
      drawDishAntenna(P, -50, 7.4, 0, 5.6, 0.25, 0.48, hull, gold, 3.0);

      // Utility Hardpoints anchored flush on EU Manta hulls
      if (hasArmor) {
        for (const sgn of [-1, 1]) {
          drawPBRPart(P, meshBox, 46, 0, sgn * 26, 0, -sgn * 0.38, 0, 2.0, 8.6, 11.4, 0, hull, stripe, 0.36, 0.30);
          drawStrut(P, 40, 0, sgn * 19, 46, 0, sgn * 25, 1.5, [0.46,0.50,0.56]);
        }
      }
      if (hasCap) {
        for (const sgn of [-1, 1]) {
          drawPBRPart(P, meshBox, -4, 6.4, sgn * 36, 0, 0, 0, 11.2, 2.8, 4.6, 1, [0.34,0.38,0.44], hull, 0.86, 0.30);
          for (let i = 0; i < 4; i++) {
            drawPBRPart(P, meshCyl, -8 + i*2.7, 8.2, sgn * 36, 0, 0, Math.PI*0.5, 2.8, 1.8, 1.8, 0, hull, stripe, 0.34, 0.30);
            drawPBRPart(P, meshRing, -8 + i*2.7, 9.5, sgn * 36, 0, 0, Math.PI*0.5, 0.40, 1.95, 1.95, 7, [0,0,0],[0,0,0],0,0,0,0, [0.14,0.62,1.15]);
          }
        }
      }
      if (hasCiws) {
        const ciwsYaw = -turretYaw * 0.45 + Math.sin(timeNow * 1.4) * 0.55;
        for (const sgn of [-1, 1]) {
          const C = m4.create(), CL = m4.create();
          m4.fromTRS(CL, -36, 6.4, sgn * 36, 0, ciwsYaw, 0, 0.84, 0.84, 0.84);
          m4.mul(C, P, CL);
          drawPBRPart(C, meshCyl, 0, -0.5, 0, 0, 0, Math.PI*0.5, 2.4, 4.4, 4.4, 1, [0.34,0.38,0.44], hull, 0.88, 0.30);
          drawPBRPart(C, meshCupola, -0.2, 0.45, 0, 0, 0, 0, 4.6, 2.2, 4.2, 0, hull, stripe, 0.28, 0.34);
          for (const bz of [-0.55, 0.55]) drawPBRPart(C, meshCyl, 3.6, 1.45, bz, 0, 0, 0, 4.8, 0.46, 0.46, 1, [0.22,0.25,0.30], gold, 0.92, 0.22);
        }
      }
      if (hasReactor) {
        drawPBRPart(P, meshCyl, 0, 7.2, 0, 0, 0, Math.PI*0.5, 2.6, 10.6, 10.6, 1, [0.34,0.38,0.44], hull, 0.88, 0.30);
        drawPBRPart(P, meshRing, 0, 8.8, 0, 0, 0, Math.PI*0.5, 1.6, 11.2, 11.2, 2, gold, gold, 0.95, 0.22);
        drawPBRPart(P, meshCyl, 0, 8.8, 0, 0, 0, Math.PI*0.5, 1.4, 7.4, 7.4, 7, [0,0,0],[0,0,0],0,0,0,0, [0.22,0.92,1.55]);
      }
      if (hasFcs) {
        for (const sgn of [-1, 1]) {
          drawPBRPart(P, meshBox, 58, 3.2, sgn * 8.4, 0, -sgn * 0.50, 0.22, 1.4, 3.4, 4.8, 8, [0.10, 0.28, 0.42], gold, 0.92, 0.08);
        }
      }
      const stEU = Math.sin(timeNow * 5 + (ship.id || 0)) > 0.65 ? 2.6 : 0.45;
      drawPBRPart(P, meshSphere, -44, 5.5, -75.0, 0, 0, 0, 1.25, 1.25, 1.25, 7, [0,0,0],[0,0,0],0,0,0,0, [stEU, 0.14, 0.10]);
      drawPBRPart(P, meshSphere, -44, 5.5,  75.0, 0, 0, 0, 1.25, 1.25, 1.25, 7, [0,0,0],[0,0,0],0,0,0,0, [0.12, stEU, 0.32]);
    }

    // === STANDARD-SHIP UTILITY HARDPOINT HARDWARE & BEACONS (Titans use bespoke hull-specific mounts above) ===
    const isT = !!f.isTitan;
    const nat = f.nation || f.id;
    if (!isT) {
      if (hasArmor) {
        const ax = nat === 'us' ? 21.5 : nat === 'ru' ? 24.4 : nat === 'eu' ? 23.0 : 25.5;
        const azOff = nat === 'ru' ? 8.8 : nat === 'eu' ? 11.4 : 9.6;
        for (const sgn of [-1, 1]) {
          const az = sgn * azOff;
          drawPBRPart(P, meshBox, ax, 0, az * 0.94, 0, -sgn * 0.34, 0, 0.85, 5.8, 6.8, 1, [0.46,0.50,0.56], hull, 0.86, 0.32);
          drawPBRPart(P, meshBox, ax + 1.5, 0, az, 0, -sgn * 0.34, 0, 1.25, 6.6, 7.8, 0, hull, stripe, 0.32, 0.32, 0, 0, [0,0,0], 0.9, 0.9);
          drawPBRPart(P, meshBox, ax + 2.02, 0, az, 0, -sgn * 0.34, 0, 0.24, 5.6, 0.65, 6, stripe, gold, 0.22, 0.34);
          for (const oy of [-2.1, 2.1]) {
            drawPBRPart(P, meshCyl, ax - 0.6, oy, az * 0.82, 0, -sgn * 0.34, 0, 4.4, 0.58, 0.58, 1, [0.68,0.72,0.78], gold, 0.90, 0.26);
          }
        }
      }
      if (hasCap) {
        const capX = nat === 'us' ? -6 : nat === 'ru' ? -2 : nat === 'eu' ? -10 : -5;
        const capY = nat === 'ru' ? 6.4 : nat === 'eu' ? 4.9 : 5.6;
        const capZ = nat === 'eu' ? 10.0 : 4.2;
        for (const sgn of [-1, 1]) {
          const cz = sgn * capZ;
          const CM = m4.create(), T1 = m4.create(), T2 = m4.create();
          m4.fromTRS(T1, capX, capY, cz, 0, 0, 0, 0.68, 0.68, 0.68);
          m4.fromTRS(T2, -capX, -capY, -cz, 0, 0, 0, 1, 1, 1);
          m4.mul(CM, T1, T2); m4.mul(CM, P, CM);
          drawPBRPart(CM, meshBox, capX, capY - 0.9, cz, 0, 0, 0, 10.4, 1.9, 4.4, 1, [0.34,0.38,0.44], hull, 0.86, 0.32);
          for (let i = 0; i < 4; i++) {
            const cx = capX - 3.6 + i * 2.4;
            drawPBRPart(CM, meshCyl, cx, capY + 1.0, cz, 0, 0, Math.PI * 0.5, 2.8, 1.85, 1.85, 0, hull, stripe, 0.34, 0.32, 0, 0, [0,0,0], 0.5, 0.5);
            drawPBRPart(CM, meshRing, cx, capY + 2.35, cz, 0, 0, Math.PI * 0.5, 0.38, 1.98, 1.98, 7, [0,0,0],[0,0,0],0,0,0,0, [0.14, 0.62, 1.15]);
          }
          drawPBRPart(CM, meshBox, capX, capY + 2.55, cz, 0, 0, 0, 9.6, 0.36, 0.65, 2, gold, gold, 0.95, 0.22);
        }
      }
      if (hasCiws) {
        const ciwsYaw = -turretYaw * 0.45 + Math.sin(timeNow * 1.4) * 0.55;
        const cx0 = nat === 'ru' ? -20 : nat === 'eu' ? -14 : -13;
        const cy0 = nat === 'ru' ? 7.6 : nat === 'eu' ? 4.8 : 5.4;
        const cz0 = nat === 'ru' ? 5.6 : nat === 'eu' ? 10.0 : 4.2;
        for (const sgn of [-1, 1]) {
          const C = m4.create(), CL = m4.create();
          m4.fromTRS(CL, cx0, cy0, sgn * cz0, 0, ciwsYaw, 0, 0.62, 0.62, 0.62);
          m4.mul(C, P, CL);
          drawPBRPart(C, meshCyl, 0, -0.55, 0, 0, 0, Math.PI * 0.5, 2.2, 4.3, 4.3, 1, [0.34,0.38,0.44], hull, 0.88, 0.30);
          drawPBRPart(C, meshCupola, -0.2, 0.45, 0, 0, 0, 0, 4.6, 2.2, 4.2, 0, hull, stripe, 0.28, 0.34, 0, 0, [0,0,0], 0.42, 0.42);
          drawPBRPart(C, meshCyl, -0.35, 3.05, 0, 0, 0, Math.PI * 0.5, 2.2, 1.85, 1.85, 0, [0.88,0.90,0.93], stripe, 0.24, 0.30);
          drawPBRPart(C, meshSphere, -0.35, 4.05, 0, 0, 0, 0, 0.92, 0.78, 0.92, 0, [0.88,0.90,0.93], stripe, 0.24, 0.30);
          for (const bz of [-0.55, 0.55]) {
            drawPBRPart(C, meshCyl, 3.6, 1.45, bz, 0, 0, 0, 4.8, 0.46, 0.46, 1, [0.22,0.25,0.30], gold, 0.92, 0.22);
          }
          drawPBRPart(C, meshBox, 4.7, 1.45, 0, 0, 0, 0, 0.48, 0.70, 1.7, 1, [0.58,0.62,0.68], gold, 0.90, 0.26);
        }
      }
      if (hasReactor) {
        const rx0 = nat === 'ru' ? -18 : nat === 'eu' ? -11 : -12;
        const ry0 = nat === 'ru' ? 8.6 : nat === 'eu' ? 4.8 : 6.0;
        const rSc = 0.76;
        drawPBRPart(P, meshCyl, rx0, ry0 - 0.8, 0, 0, 0, Math.PI * 0.5, 2.2*rSc, 6.2*rSc, 6.2*rSc, 1, [0.34,0.38,0.44], hull, 0.88, 0.30);
        drawPBRPart(P, meshRing, rx0, ry0 + 0.6, 0, 0, 0, Math.PI * 0.5, 1.4*rSc, 6.6*rSc, 6.6*rSc, 2, gold, gold, 0.95, 0.22);
        drawPBRPart(P, meshCyl, rx0, ry0 + 0.6, 0, 0, 0, Math.PI * 0.5, 1.1*rSc, 4.4*rSc, 4.4*rSc, 7, [0,0,0],[0,0,0],0,0,0,0, [0.22, 0.92, 1.55]);
        drawPBRPart(P, meshSphere, rx0, ry0 + 1.2, 0, 0, 0, 0, 1.8*rSc, 1.0*rSc, 1.8*rSc, 1, [0.58,0.62,0.68], gold, 0.90, 0.26);
      }
      if (hasFcs) {
        const fx0 = nat === 'ru' ? 16.5 : nat === 'eu' ? 18.0 : 19.5;
        for (const sgn of [-1, 1]) {
          drawPBRPart(P, meshBox, fx0, 4.2, sgn * 6.4, 0, -sgn * 0.52, 0.25, 0.9, 2.3, 3.1, 1, [0.46,0.50,0.56], hull, 0.86, 0.30);
          drawPBRPart(P, meshBox, fx0 + 0.45, 4.2, sgn * 6.6, 0, -sgn * 0.52, 0.25, 0.20, 1.8, 2.5, 8, [0.10, 0.28, 0.42], gold, 0.92, 0.08);
        }
      }
      const strobe = Math.sin(timeNow * 5 + (ship.id || 0)) > 0.65 ? 2.6 : 0.45;
      const beaconX = nat === 'us' ? 0 : nat === 'ru' ? -12 : nat === 'eu' ? -4 : -6;
      const beaconZ = nat === 'us' ? 47 : nat === 'ru' ? 35 : nat === 'eu' ? 29 : 46;
      for (const sgn of [-1, 1]) {
        drawPBRPart(P, meshCyl, beaconX, 2.55, sgn * beaconZ, 0, 0, Math.PI * 0.5, 3.2, 0.68, 0.68, 5, [0.3,0.34,0.4], hull, 0.85, 0.32);
      }
      drawPBRPart(P, meshSphere, beaconX, 4.3, -beaconZ, 0, 0, 0, 0.95, 0.95, 0.95, 7, [0,0,0],[0,0,0],0,0,0,0, [strobe, 0.14, 0.10]);
      drawPBRPart(P, meshSphere, beaconX, 4.3,  beaconZ, 0, 0, 0, 0.95, 0.95, 0.95, 7, [0,0,0],[0,0,0],0,0,0,0, [0.12, strobe, 0.32]);
    }
  }

  /* ================================================================
   * 7. ADDITIVE FX RENDERING HELPERS
   * ================================================================ */
  function drawFxMesh(mesh, mat, color, alpha, mode) {
    gl.uniformMatrix4fv(locFX.uModel, false, mat);
    gl.uniform3fv(locFX.uColor, color);
    gl.uniform1f(locFX.uAlpha, alpha);
    gl.uniform1i(locFX.uFxMode, mode);
    gl.bindVertexArray(mesh.vao);
    gl.drawElements(gl.TRIANGLES, mesh.count, gl.UNSIGNED_SHORT, 0);
  }

  function billboardMat(x, y, z, size) {
    // Extract camera right/up from viewMat so quad always faces camera!
    const m = m4.create();
    m[0] = viewMat[0] * size; m[1] = viewMat[4] * size; m[2] = viewMat[8]  * size; m[3] = 0;
    m[4] = viewMat[1] * size; m[5] = viewMat[5] * size; m[6] = viewMat[9]  * size; m[7] = 0;
    m[8] = viewMat[2] * size; m[9] = viewMat[6] * size; m[10]= viewMat[10] * size; m[11]= 0;
    m[12] = x; m[13] = y; m[14] = z; m[15] = 1;
    return m;
  }

  /* ================================================================
   * 8. GAME STATE, PHYSICS & AI (PRESERVING FULL DEPTH)
   * ================================================================ */
  const config = {
    faction: 'cn', primary: 'railgun', secondary: 'sec_pulse', missile: 'hj_twin', missile2: 'hj_twin',
    util: 'radiator', util2: 'reactor',
    mode: '2v2', orbit: 'leo', enemyFaction: 'auto', enemyTier: 'auto', classFilter: 'all'
  };

  const ARENA_RADIUS = 3200;
  let state = 'hangar'; // hangar | playing | paused | ended
  let camMode = 'chase'; // 'chase' | 'tactical'
  let time = 0, matchTime = 0, hitstop = 0, shake = 0, hitFlash = 0;
  let fcsState = { targetId: null, leadX: 0, leadZ: 0, locked: false };
  let hangarYaw = 0.72, hangarPitch = 0.35, hangarDist = 178, hangarDrag = false, lastDragX = 0, lastDragY = 0;
  let hangarView = 'ship';
  let smoothHangarTarget = [0, -14, 0];
  let hangarCamGoal = { target: [0, -14, 0], yaw: null, pitch: null, dist: null };

  const keys = new Set();
  const mouse = { x: viewW / 2, y: viewH / 2, wx: 0, wz: 0, down: false, rdown: false };

  let ships = [], projectiles = [], missiles = [], drones = [], flares = [], particles = [], debris = [], beams = [], shockwaves = [], killFeed = [];
  let stats = { kills: 0, damage: 0, intercepts: 0 };
  let nextId = 1;

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function angleDiff(a, b) {
    let d = b - a;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    return d;
  }

  function createShip({ faction, team, isPlayer, x, z, angle, primary, secondary, missile, missile2, util, util2, callsign }) {
    const f = FACTIONS[faction];
    const u1 = UTILITIES[util] || UTILITIES.radiator;
    const u2 = f.isTitan ? (UTILITIES[util2 || f.defaultUtil2] || UTILITIES.reactor) : null;
    const hpMult = u1.hpMult * (u2 ? u2.hpMult : 1);
    const armorAdd = u1.armorAdd + (u2 ? u2.armorAdd : 0);
    const coolMult = u1.coolMult * (u2 ? u2.coolMult : 1);
    const heatCapMult = u1.heatCapMult * (u2 ? u2.heatCapMult : 1);
    const speedMult = u1.speedMult * (u2 ? u2.speedMult : 1);
    const ciwsMult = u1.ciwsMult * (u2 ? u2.ciwsMult : 1);
    const turretMult = (u1.turretMult || 1) * (u2 ? (u2.turretMult || 1) : 1);
    const fcsMult = (u1.fcsMult || 1) * (u2 ? (u2.fcsMult || 1) : 1);
    const maxHp = Math.round(f.hp * hpMult);
    const maxHeat = Math.round(f.heatCap * heatCapMult);
    return {
      id: nextId++, faction, nation: f.nation || f.id, isTitan: !!f.isTitan, team, isPlayer,
      callsign: callsign || `${f.callsign}-${nextId % 9 + 1}`,
      x, z, y3d: 0, vx: 0, vz: 0, angle, aimAngle: angle, secAimAngle: angle, angVel: 0, pitch: 0, roll: 0,
      radius: f.radius || (f.id === 'ru' ? 44 : f.id === 'us' ? 46 : 42),
      hp: maxHp, maxHp, armor: clamp(f.armor + armorAdd, 0, 0.55),
      thrust: f.thrust * speedMult, strafe: f.strafe * speedMult,
      turnRate: f.turnRate, turretRate: (f.turretRate || 1.65) * turretMult, maxSpeed: f.maxSpeed * speedMult,
      heat: 0, heatCap: maxHeat, coolRate: f.coolRate * coolMult, overheated: false, venting: false,
      fuel: 100, boosting: false, thrusting: 0,
      primary, secondary: f.isTitan ? (secondary || f.defaultSecondary || 'sec_pulse') : null,
      missile, missile2: f.isTitan ? (missile2 || f.defaultMissile2 || f.defaultMissile) : null,
      util, util2: f.isTitan ? (util2 || f.defaultUtil2 || 'reactor') : null,
      ciwsRate: f.ciwsRate * ciwsMult, fcsMult,
      fireCd: 0, secCd: 0, missileCd: 0, missile2Cd: 0, flareCharges: f.isTitan ? 4 : 3, flareCd: 0, flareRegen: 0,
      specialCd: 0, specialMaxCd: f.specialMaxCd || (f.nation === 'ru' ? 20 : f.nation === 'eu' ? 12 : f.nation === 'us' ? 16 : 11),
      shieldTimer: 0, empTimer: 0, ciwsCd: 0, recoil: 0, alive: true, driftMode: false,
      aiStrafeDir: Math.random() < 0.5 ? 1 : -1, aiSwitchTimer: 1.5 + Math.random() * 2.5,
      shed60: false, shed30: false, laserActive: false, laserEndX: 0, laserEndZ: 0
    };
  }

  function resolveEnemyFactionId(nation, playerIsTitan) {
    const useTitan = config.enemyTier === 'titan' || (config.enemyTier === 'auto' && playerIsTitan);
    const id = useTitan ? `${nation}_titan` : nation;
    return FACTIONS[id] ? id : nation;
  }

  function startBattle() {
    Sound.unlock();
    ships = []; projectiles = []; missiles = []; drones = []; flares = [];
    particles = []; debris = []; beams = []; shockwaves = []; killFeed = [];
    matchTime = 0; hitstop = 0; shake = 0;
    stats = { kills: 0, damage: 0, intercepts: 0 };

    const nations = ['cn', 'us', 'ru', 'eu'];
    const pF = config.faction;
    const pFact = FACTIONS[pF];
    const pNation = pFact.nation || pF;
    const rivalNations = nations.filter(i => i !== pNation);

    if (config.mode === 'ffa') {
      // Wide orbital separation (~1700–2400m between combatants!)
      const spawns = [
        { x: -1280, z: 0, ang: 0 },
        { x:  1280, z: 0, ang: Math.PI },
        { x: 0, z: -1280, ang: Math.PI * 0.5 },
        { x: 0, z:  1280, ang: -Math.PI * 0.5 }
      ];
      nations.forEach((nat, idx) => {
        const sp = spawns[idx], isP = nat === pNation;
        const fid = isP ? pF : resolveEnemyFactionId(nat, !!pFact.isTitan);
        const f = FACTIONS[fid];
        ships.push(createShip({
          faction: fid, team: idx, isPlayer: isP, x: sp.x, z: sp.z, angle: sp.ang,
          primary: isP ? config.primary : f.defaultPrimary,
          secondary: isP ? config.secondary : f.defaultSecondary,
          missile: isP ? config.missile : f.defaultMissile,
          missile2: isP ? config.missile2 : f.defaultMissile2,
          util: isP ? config.util : f.defaultUtil,
          util2: isP ? config.util2 : f.defaultUtil2,
          callsign: `${f.callsign}-${idx + 1}`
        }));
      });
    } else {
      const count = config.mode === '1v1' ? 1 : config.mode === '2v2' ? 2 : 3;
      const eNat = config.enemyFaction === 'auto' ? rivalNations[Math.floor(Math.random() * rivalNations.length)] : config.enemyFaction;
      const eF = resolveEnemyFactionId(eNat, !!pFact.isTitan);
      const spacing = (pFact.isTitan || FACTIONS[eF].isTitan) ? 380 : 310;
      // Team fleets face off across a stately 2500m orbital corridor!
      for (let i = 0; i < count; i++) {
        const zOff = (i - (count - 1) / 2) * spacing, f = FACTIONS[pF], isP = i === 0;
        ships.push(createShip({
          faction: pF, team: 0, isPlayer: isP, x: -1280, z: zOff, angle: 0,
          primary: isP ? config.primary : f.defaultPrimary,
          secondary: isP ? config.secondary : f.defaultSecondary,
          missile: isP ? config.missile : f.defaultMissile,
          missile2: isP ? config.missile2 : f.defaultMissile2,
          util: isP ? config.util : f.defaultUtil,
          util2: isP ? config.util2 : f.defaultUtil2,
          callsign: `${f.callsign}-${i + 1}`
        }));
      }
      for (let i = 0; i < count; i++) {
        const zOff = (i - (count - 1) / 2) * spacing, f = FACTIONS[eF];
        ships.push(createShip({
          faction: eF, team: 1, isPlayer: false, x: 1280, z: zOff, angle: Math.PI,
          primary: f.defaultPrimary, secondary: f.defaultSecondary,
          missile: f.defaultMissile, missile2: f.defaultMissile2,
          util: f.defaultUtil, util2: f.defaultUtil2,
          callsign: `${f.callsign}-R${i + 1}`
        }));
      }
    }

    // Snap camera directly behind player at match start (zero dizzying whip-pan!)
    const p = ships.find(s => s.isPlayer);
    if (p) {
      const back = p.isTitan ? 430 : 265, up = p.isTitan ? 245 : 145;
      const ahead = p.isTitan ? 210 : 175;
      smoothCam.angle = p.angle;
      smoothCam.eye = [p.x - Math.cos(p.angle) * back, up, p.z - Math.sin(p.angle) * back];
      smoothCam.target = [p.x + Math.cos(p.angle) * ahead, -10, p.z + Math.sin(p.angle) * ahead];
    }

    state = 'playing';
    glCanvas.classList.add('combat');
    document.getElementById('hangar-overlay').classList.add('hidden');
    document.getElementById('hud-overlay').classList.remove('hidden');
    document.getElementById('pause-modal').classList.add('hidden');
    document.getElementById('result-modal').classList.add('hidden');
    renderHudScoreHeader();
  }

  function returnToHangar() {
    state = 'hangar';
    glCanvas.classList.remove('combat');
    document.getElementById('hangar-overlay').classList.remove('hidden');
    document.getElementById('hud-overlay').classList.add('hidden');
    document.getElementById('pause-modal').classList.add('hidden');
    document.getElementById('result-modal').classList.add('hidden');
  }

  function togglePause() {
    if (state === 'playing') { state = 'paused'; document.getElementById('pause-modal').classList.remove('hidden'); }
    else if (state === 'paused') { state = 'playing'; document.getElementById('pause-modal').classList.add('hidden'); }
  }

  function toggleCamMode() {
    camMode = camMode === 'chase' ? 'tactical' : 'chase';
    document.getElementById('hud-cam-btn').textContent = camMode === 'chase' ? '视角: 追尾 [V]' : '视角: 战术 [V]';
    document.getElementById('hud-cam-tag').textContent = camMode === 'chase' ? '追尾3D' : '战术3D';
  }

  function spawnParticles(x, y, z, count, opts = {}) {
    const { speedMin = 25, speedMax = 150, color = [1, 0.78, 0.42], size = 8, life = 0.5 } = opts;
    for (let i = 0; i < count; i++) {
      let dx = Math.random()*2-1, dy = (Math.random()-0.5)*0.9, dz = Math.random()*2-1;
      const l = Math.hypot(dx, dy, dz) || 1;
      const sp = speedMin + Math.random() * (speedMax - speedMin);
      particles.push({ x, y, z, vx: dx/l*sp, vy: dy/l*sp, vz: dz/l*sp, color, size: size*(0.7+Math.random()*0.7), life: life*(0.7+Math.random()*0.6), maxLife: life });
    }
  }

  function spawnDebris(x, y, z, count, colRGB, big = false) {
    for (let i = 0; i < count; i++) {
      let dx = Math.random()*2-1, dy = Math.random()*0.8-0.4, dz = Math.random()*2-1;
      const l = Math.hypot(dx, dy, dz) || 1;
      const sp = (big ? 50 : 30) + Math.random() * (big ? 160 : 90);
      debris.push({
        x, y, z, vx: dx/l*sp, vy: dy/l*sp, vz: dz/l*sp,
        rx: Math.random()*6, ry: Math.random()*6, rz: Math.random()*6,
        drx: (Math.random()-0.5)*4, dry: (Math.random()-0.5)*4,
        sx: big ? 8+Math.random()*10 : 4+Math.random()*6,
        sy: big ? 2+Math.random()*4 : 1+Math.random()*2,
        sz: big ? 5+Math.random()*7 : 3+Math.random()*4,
        color: colRGB, life: 4 + Math.random() * 4
      });
    }
  }

  function addKillFeed(text) {
    killFeed.unshift({ text, life: 5.5 });
    if (killFeed.length > 4) killFeed.pop();
    document.getElementById('kill-feed').innerHTML = killFeed.map(k => `<div class="feed-item">${k.text}</div>`).join('');
  }

  function applyDamage(target, amount, armorPen, attacker, hx, hy, hz) {
    if (!target.alive) return;
    let dmg = amount * (1 - target.armor * (1 - (armorPen || 0)));
    if (target.shieldTimer > 0) dmg *= 0.60;
    target.hp -= dmg;
    if (attacker && attacker.isPlayer) { stats.damage += Math.round(dmg); if (target.team !== attacker.team) hitFlash = 1.0; }
    if (hx !== undefined) spawnParticles(hx, hy, hz, 4, { speedMin: 35, speedMax: 165, color: target.shieldTimer > 0 ? [1.2, 0.85, 0.35] : [1.3, 0.72, 0.28], size: 7, life: 0.26 });
    if (target.isPlayer || (attacker && attacker.isPlayer)) Sound.playHit(target.isPlayer ? 0.09 : 0.05);

    const ratio = target.hp / target.maxHp, f = FACTIONS[target.faction];
    if (!target.shed60 && ratio < 0.6) { target.shed60 = true; spawnDebris(target.x, 2, target.z, 5, f.solarRGB, false); }
    if (!target.shed30 && ratio < 0.3) { target.shed30 = true; spawnDebris(target.x, 3, target.z, 6, f.hullRGB, true); spawnParticles(target.x, 2, target.z, 12, { color: [1.4, 0.55, 0.18], size: 12, life: 0.55 }); }

    if (target.hp <= 0) {
      target.hp = 0; target.alive = false;
      destroyShip(target, attacker);
    }
  }

  function destroyShip(ship, attacker) {
    const f = FACTIONS[ship.faction];
    shockwaves.push({ x: ship.x, y: 0, z: ship.z, r: 10, maxR: 155, color: [1.5, 0.95, 0.55], life: 0.65, maxLife: 0.65 });
    spawnParticles(ship.x, 0, ship.z, 42, { speedMin: 40, speedMax: 280, color: [1.6, 0.85, 0.32], size: 22, life: 0.95 });
    spawnParticles(ship.x, 0, ship.z, 18, { speedMin: 20, speedMax: 160, color: [0.95, 0.96, 1.0], size: 16, life: 0.8 });
    spawnDebris(ship.x, 0, ship.z, 12, f.hullRGB, true);
    spawnDebris(ship.x, 0, ship.z, 6, f.solarRGB, false);
    Sound.playExplosion(true);
    shake = Math.max(shake, ship.isPlayer ? 22 : 12);
    hitstop = ship.isPlayer ? 0.08 : 0.04;
    if (attacker && attacker.isPlayer && attacker.team !== ship.team) stats.kills++;
    addKillFeed(`${attacker ? attacker.callsign : '环境碰撞'} 击毁 ${ship.callsign} (${f.short})`);
    renderHudScoreHeader();
    checkMatchEnd();
  }

  function checkMatchEnd() {
    if (state !== 'playing') return;
    const aliveTeams = new Set(ships.filter(s => s.alive).map(s => s.team));
    const p = ships.find(s => s.isPlayer);
    let ended = false, victory = false, desc = '';
    if (config.mode === 'ffa') {
      if (!p || !p.alive) { ended = true; desc = '你的空间站战舰已在轨道上解体。'; }
      else if (aliveTeams.size <= 1) { ended = true; victory = true; desc = '在四大太空力量的混战中，你成为最后驻守轨道的霸主！'; }
    } else {
      if (!aliveTeams.has(1)) { ended = true; victory = true; desc = '敌方舰队全部解体，本方轨道防区已完全肃清。'; }
      else if (!aliveTeams.has(0)) { ended = true; desc = '我方武装空间站编队全军覆没，轨道制空权失守。'; }
    }
    if (ended) {
      state = 'ended';
      glCanvas.classList.remove('combat');
      document.getElementById('hud-overlay').classList.add('hidden');
      document.getElementById('result-kicker').textContent = victory ? 'MISSION ACCOMPLISHED' : 'STATION LOST';
      document.getElementById('result-title').textContent = victory ? '轨道制空权确立' : '战舰失联 · 任务失败';
      document.getElementById('result-title').style.color = victory ? '#54d99b' : '#f07168';
      document.getElementById('result-desc').textContent = desc;
      document.getElementById('result-stats').innerHTML = `
        <div class="stat-tile"><div class="v">${stats.kills}</div><div class="k">击毁战舰</div></div>
        <div class="stat-tile"><div class="v">${stats.damage}</div><div class="k">造成伤害</div></div>
        <div class="stat-tile"><div class="v">${stats.intercepts}</div><div class="k">拦截导弹</div></div>`;
      document.getElementById('result-modal').classList.remove('hidden');
    }
  }

  // Exact quadratic intercept solver returning { x, z, t } for constant-velocity moving target
  function solveLeadTarget(sx, sz, tx, tz, tvx, tvz, projSpeed) {
    const rx = tx - sx, rz = tz - sz;
    const d0 = Math.hypot(rx, rz);
    if (!projSpeed || projSpeed <= 0) return { x: tx, z: tz, t: 0 };
    const a = tvx * tvx + tvz * tvz - projSpeed * projSpeed;
    const b = 2 * (rx * tvx + rz * tvz);
    const c = rx * rx + rz * rz;
    let t = d0 / projSpeed;
    if (Math.abs(a) < 1e-3) {
      if (Math.abs(b) > 1e-3 && -c / b > 0) t = -c / b;
    } else {
      const disc = b * b - 4 * a * c;
      if (disc >= 0) {
        const sq = Math.sqrt(disc);
        const t1 = (-b - sq) / (2 * a);
        const t2 = (-b + sq) / (2 * a);
        const pos = [t1, t2].filter(v => v > 0.01);
        if (pos.length) t = Math.min(...pos);
      }
    }
    t = clamp(t, 0, 2.2);
    return { x: tx + tvx * t, z: tz + tvz * t, t };
  }

  // Screen-space Fire-Control System selector: prefers enemy whose hull OR lead pip is closest to cursor
  function findFireControlTarget(ship, cursorX, cursorY) {
    const w = PRIMARY_WEAPONS[ship.primary];
    const isBeam = ship.primary === 'laser' || ship.primary === 'plasma_beam';
    const spd = isBeam ? 0 : (w.speed || 2000);
    const maxPx = 195 * (ship.fcsMult || 1);
    let best = null, bestScore = Infinity, bestLead = null, bestDistPx = Infinity;
    for (const s of ships) {
      if (!s.alive || s.team === ship.team) continue;
      const lead = spd > 0 ? solveLeadTarget(ship.x, ship.z, s.x, s.z, s.vx, s.vz, spd) : { x: s.x, z: s.z, t: 0 };
      const scHull = worldToScreen(s.x, 4, s.z);
      const scLead = worldToScreen(lead.x, 6, lead.z);
      let dPx = Infinity;
      if (scHull) dPx = Math.min(dPx, Math.hypot(scHull[0] - cursorX, scHull[1] - cursorY));
      if (scLead) dPx = Math.min(dPx, Math.hypot(scLead[0] - cursorX, scLead[1] - cursorY));
      if (dPx < maxPx && dPx < bestScore) {
        bestScore = dPx; bestDistPx = dPx; best = s; bestLead = lead;
      }
    }
    return best ? { ship: best, lead: bestLead, distPx: bestDistPx } : null;
  }

  function findBestMissileTarget(ship) {
    let best = null, bs = Infinity;
    for (const s of ships) {
      if (!s.alive || s.team === ship.team) continue;
      const d = Math.hypot(s.x - ship.x, s.z - ship.z);
      const ae = Math.abs(angleDiff(ship.aimAngle, Math.atan2(s.z - ship.z, s.x - ship.x)));
      const score = d + (ship.isPlayer ? ae * 680 : ae * 220);
      if (score < bs) { bs = score; best = s; }
    }
    return best;
  }

  function firePrimary(ship, dt) {
    const w = PRIMARY_WEAPONS[ship.primary];
    if (ship.overheated || ship.venting) return;
    const muzzleDist = ship.isTitan ? 58 : 32;
    const mx = ship.x + Math.cos(ship.aimAngle) * muzzleDist;
    const mz = ship.z + Math.sin(ship.aimAngle) * muzzleDist;
    const my = ship.isTitan ? 9.2 : 7.5;

    if (ship.primary === 'laser' || ship.primary === 'plasma_beam') {
      ship.laserActive = true;
      ship.heat = Math.min(ship.heatCap, ship.heat + w.heat * dt * 13);
      if (ship.heat >= ship.heatCap) { ship.overheated = true; ship.laserActive = false; Sound.playFlareVent(); return; }
      let hd = w.range, hs = null;
      const dxL = Math.cos(ship.aimAngle), dzL = Math.sin(ship.aimAngle);
      for (const s of ships) {
        if (!s.alive || s.team === ship.team) continue;
        const dx = s.x - mx, dz = s.z - mz;
        const pr = dx*dxL + dz*dzL;
        if (pr < 0 || pr > hd) continue;
        if (Math.abs(-dx*dzL + dz*dxL) <= s.radius + (ship.primary === 'plasma_beam' ? 6 : 0)) { hd = pr; hs = s; }
      }
      ship.laserEndX = mx + dxL * hd;
      ship.laserEndZ = mz + dzL * hd;
      if (hs) applyDamage(hs, w.dps * dt, w.armorPen, ship, ship.laserEndX, my, ship.laserEndZ);
      return;
    }

    if (ship.fireCd > 0) return;
    ship.fireCd = w.cooldown;
    ship.recoil = 1.0;
    ship.heat = Math.min(ship.heatCap, ship.heat + w.heat);
    if (ship.heat >= ship.heatCap) { ship.overheated = true; Sound.playFlareVent(); }

    // Zero-velocity-drift shells that converge cleanly onto the FCS target distance
    const convDist = (ship.isPlayer && fcsState.locked)
      ? Math.max(180, Math.hypot(fcsState.leadX - ship.x, fcsState.leadZ - ship.z))
      : 950;
    const shots = w.salvo || 1;
    const spreadOff = ship.primary === 'gauss_twin' ? 4.2 : 2.8;
    const pRad = ship.primary === 'gauss_twin' ? 9.0 : ship.primary === 'heavy_cannon' ? 8.5 : ship.primary === 'railgun' ? 6.5 : 5.5;
    const pCol = ship.primary === 'gauss_twin' ? [0.68, 1.50, 2.0] : ship.primary === 'heavy_cannon' ? [1.7, 0.9, 0.35] : ship.primary === 'railgun' ? [0.95, 1.35, 1.8] : [1.45, 0.95, 0.42];
    for (let i = 0; i < shots; i++) {
      const off = shots === 2 ? (i === 0 ? -spreadOff : spreadOff) : 0;
      const sx = mx - Math.sin(ship.aimAngle) * off;
      const sz = mz + Math.cos(ship.aimAngle) * off;
      const convAng = shots === 2 ? -Math.atan2(off, convDist) : 0;
      const ang = ship.aimAngle + convAng + (Math.random() - 0.5) * w.spread;
      projectiles.push({
        ownerId: ship.id, team: ship.team, type: ship.primary,
        x: sx, px: sx, y: my, z: sz, pz: sz,
        vx: Math.cos(ang)*w.speed, vz: Math.sin(ang)*w.speed,
        damage: shots === 2 ? w.damage*0.55 : w.damage, armorPen: w.armorPen,
        knock: ship.primary === 'heavy_cannon' ? 140 : ship.primary === 'gauss_twin' ? 75 : 35, life: 2.5,
        radius: pRad, color: pCol
      });
    }
    ship.vx -= Math.cos(ship.aimAngle) * w.recoil * 0.28;
    ship.vz -= Math.sin(ship.aimAngle) * w.recoil * 0.28;
    spawnParticles(mx, my, mz, (ship.primary === 'heavy_cannon' || ship.primary === 'gauss_twin') ? 7 : 3, { speedMin: 40, speedMax: 150, color: pCol, size: 10, life: 0.16 });
    if (ship.isPlayer) {
      shake = Math.max(shake, ship.primary === 'heavy_cannon' ? 5.2 : ship.primary === 'gauss_twin' ? 3.8 : 1.5);
      if (ship.primary === 'heavy_cannon' || ship.primary === 'gauss_twin') Sound.playHeavyCannon();
      else if (ship.primary === 'railgun') Sound.playRailgun();
      else Sound.playAutocannon();
    }
  }

  // Titan flanking secondary battery auto-targeting nearest enemy in range (manual trigger [F] or linked fire)
  function fireSecondary(ship, manual = false) {
    if (!ship.isTitan || !ship.secondary || ship.secCd > 0 || ship.overheated || ship.venting) return;
    const sw = SECONDARY_WEAPONS[ship.secondary];
    if (!sw) return;
    let tgt = null, bd = sw.range;
    for (const s of ships) {
      if (!s.alive || s.team === ship.team) continue;
      const d = Math.hypot(s.x - ship.x, s.z - ship.z);
      if (d <= bd) { bd = d; tgt = s; }
    }
    if (!tgt && !manual) return;
    const aimAng = tgt
      ? Math.atan2(tgt.z + (sw.speed ? tgt.vz * (bd / sw.speed) * 0.65 : 0) - ship.z, tgt.x + (sw.speed ? tgt.vx * (bd / sw.speed) * 0.65 : 0) - ship.x)
      : ship.aimAngle;
    ship.secAimAngle = aimAng;
    ship.secCd = sw.cooldown;
    ship.heat = Math.min(ship.heatCap, ship.heat + sw.heat);

    const sxBase = ship.x + Math.cos(ship.angle) * 6;
    const szBase = ship.z + Math.sin(ship.angle) * 6;
    const sideOffs = [-22, 22];
    for (const so of sideOffs) {
      const mx = sxBase - Math.sin(ship.angle) * so;
      const mz = szBase + Math.cos(ship.angle) * so;
      const my = 8.0;
      if (sw.id === 'sec_pulse') {
        const endX = tgt ? tgt.x : mx + Math.cos(aimAng) * sw.range;
        const endZ = tgt ? tgt.z : mz + Math.sin(aimAng) * sw.range;
        beams.push({ x1: mx, y1: my, z1: mz, x2: endX, y2: 5, z2: endZ, color: [0.32, 1.38, 1.05], width: 2.8, life: 0.14, maxLife: 0.14 });
        if (tgt) applyDamage(tgt, sw.damage * 0.55, sw.armorPen, ship, endX, 5, endZ);
      } else {
        const a = aimAng + (Math.random() - 0.5) * (sw.spread || 0.012);
        const col = sw.id === 'sec_emp' ? [0.45, 1.25, 1.95] : sw.id === 'sec_rail' ? [1.1, 1.45, 1.9] : [1.55, 1.15, 0.52];
        projectiles.push({
          ownerId: ship.id, team: ship.team, type: sw.id,
          x: mx, px: mx, y: my, z: mz, pz: mz,
          vx: Math.cos(a) * sw.speed, vz: Math.sin(a) * sw.speed,
          damage: sw.damage * 0.55, armorPen: sw.armorPen, emp: sw.emp || 0,
          knock: 10, life: 1.4, radius: sw.id === 'sec_flak' ? 7.5 : 4.5, color: col
        });
      }
    }
    if (sw.id === 'sec_flak') {
      // Flak burst also chips nearby incoming missiles
      for (let i = missiles.length - 1; i >= 0; i--) {
        const m = missiles[i];
        if (m.team !== ship.team && Math.hypot(m.x - ship.x, m.z - ship.z) < 280) {
          m.hp -= 14;
          if (m.hp <= 0) {
            spawnParticles(m.x, m.y, m.z, 7, { color: [1.6, 0.95, 0.45], size: 10, life: 0.25 });
            missiles.splice(i, 1); if (ship.isPlayer) stats.intercepts++;
          }
        }
      }
    }
  }

  function fireMissiles(ship, slot = 1) {
    const isSlot2 = slot === 2;
    if (isSlot2) {
      if (!ship.isTitan || !ship.missile2 || ship.missile2Cd > 0) return;
    } else if (ship.missileCd > 0) return;
    const mId = isSlot2 ? ship.missile2 : ship.missile;
    const m = MISSILES[mId];
    if (!m) return;
    if (isSlot2) ship.missile2Cd = m.cooldown; else ship.missileCd = m.cooldown;
    ship.heat = Math.min(ship.heatCap, ship.heat + m.heat);
    const tgt = findBestMissileTarget(ship);
    for (let i = 0; i < m.count; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const eject = ship.angle + side * Math.PI * 0.48;
      const px = ship.x + Math.cos(eject) * (ship.isTitan ? 48 : 24) + (isSlot2 ? -Math.cos(ship.angle) * 14 : 0);
      const pz = ship.z + Math.sin(eject) * (ship.isTitan ? 48 : 24) + (isSlot2 ? -Math.sin(ship.angle) * 14 : 0);
      missiles.push({
        ownerId: ship.id, team: ship.team, faction: ship.faction, type: mId,
        x: px, y: 6, z: pz,
        vx: ship.vx + Math.cos(eject) * 95, vz: ship.vz + Math.sin(eject) * 95,
        angle: ship.aimAngle + side * 0.22, speed: m.speed, turn: m.turn,
        damage: m.damage, blast: m.blast, hp: m.hp, life: m.life, fuse: 0.22,
        cluster: !!m.cluster,
        targetId: tgt ? tgt.id : null, decoyed: false
      });
    }
    if (ship.isPlayer) Sound.playMissileLaunch();
  }

  function popFlareAndVent(ship) {
    if (ship.flareCharges <= 0 || ship.flareCd > 0) return;
    ship.flareCharges--; ship.flareCd = 1.4;
    ship.heat = Math.max(0, ship.heat - ship.heatCap * 0.28);
    if (ship.overheated && ship.heat < ship.heatCap * 0.45) ship.overheated = false;
    for (let i = 0; i < 6; i++) {
      const a = Math.random() * Math.PI * 2, sp = 95 + Math.random() * 85;
      flares.push({ team: ship.team, x: ship.x, y: 3 + (Math.random()-0.5)*6, z: ship.z, vx: ship.vx + Math.cos(a)*sp, vz: ship.vz + Math.sin(a)*sp, life: 3.4 });
    }
    spawnParticles(ship.x, 2, ship.z, 18, { speedMin: 55, speedMax: 155, color: [0.95, 0.98, 1.1], size: 16, life: 0.5 });
    for (const ms of missiles) {
      if (ms.team !== ship.team && Math.hypot(ms.x - ship.x, ms.z - ship.z) < (ship.isTitan ? 420 : 360)) {
        ms.decoyed = true; ms.targetId = null; if (ship.isPlayer) stats.intercepts++;
      }
    }
    if (ship.isPlayer) Sound.playFlareVent();
  }

  function triggerSpecial(ship) {
    if (ship.specialCd > 0) return;
    ship.specialCd = ship.specialMaxCd;
    if (ship.isPlayer) Sound.playSpecial();
    const nat = ship.nation || ship.faction;
    if (nat === 'cn') {
      const count = ship.isTitan ? 6 : 4;
      for (let i = 0; i < count; i++) {
        const a = ship.aimAngle + (i - (count - 1) * 0.5) * 0.022;
        const sx = ship.x + Math.cos(a)*(ship.isTitan ? 60 : 34), sz = ship.z + Math.sin(a)*(ship.isTitan ? 60 : 34);
        projectiles.push({
          ownerId: ship.id, team: ship.team, type: 'ap_salvo',
          x: sx, px: sx, y: 8.5, z: sz, pz: sz,
          vx: Math.cos(a)*2450, vz: Math.sin(a)*2450,
          damage: ship.isTitan ? 82 : 66, armorPen: 0.65, knock: 55, life: 2.2, radius: ship.isTitan ? 8.0 : 6.5, color: [1.8, 1.25, 0.4]
        });
      }
      if (ship.isPlayer) shake = Math.max(shake, ship.isTitan ? 8.5 : 6);
    } else if (nat === 'us') {
      const dCount = ship.isTitan ? 4 : 2;
      for (let i = 0; i < dCount; i++) {
        drones.push({ ownerId: ship.id, team: ship.team, x: ship.x, y: 12, z: ship.z, orbitAng: (i / dCount) * Math.PI * 2, orbitRad: ship.isTitan ? 92 : 72, fireCd: 0.25, life: ship.isTitan ? 14.0 : 12.5 });
      }
    } else if (nat === 'ru') {
      ship.shieldTimer = ship.isTitan ? 3.5 : 3.0;
      const rad = ship.isTitan ? 240 : 180;
      shockwaves.push({ x: ship.x, y: 0, z: ship.z, r: 10, maxR: rad, color: [1.5, 0.92, 0.3], life: 0.48, maxLife: 0.48 });
      for (let i = missiles.length - 1; i >= 0; i--) {
        if (missiles[i].team !== ship.team && Math.hypot(missiles[i].x - ship.x, missiles[i].z - ship.z) < rad) {
          missiles.splice(i, 1); if (ship.isPlayer) stats.intercepts++;
        }
      }
      if (ship.isPlayer) shake = Math.max(shake, ship.isTitan ? 9 : 7);
    } else {
      const beamCount = ship.isTitan ? 2 : 1;
      const len = ship.isTitan ? 840 : 680;
      const dxL = Math.cos(ship.aimAngle), dzL = Math.sin(ship.aimAngle);
      for (let b = 0; b < beamCount; b++) {
        const off = beamCount === 2 ? (b === 0 ? -12 : 12) : 0;
        const sx = ship.x + dxL*(ship.isTitan ? 60 : 32) - dzL*off;
        const sz = ship.z + dzL*(ship.isTitan ? 60 : 32) + dxL*off;
        const ex = sx + dxL*len, ez = sz + dzL*len;
        beams.push({ x1: sx, y1: 8, z1: sz, x2: ex, y2: 8, z2: ez, color: [0.4, 1.4, 2.0], width: ship.isTitan ? 18 : 16, life: 0.42, maxLife: 0.42 });
      }
      const sx0 = ship.x + dxL*(ship.isTitan ? 60 : 32), sz0 = ship.z + dzL*(ship.isTitan ? 60 : 32);
      for (const s of ships) {
        if (!s.alive || s.team === ship.team) continue;
        const pr = (s.x-sx0)*dxL + (s.z-sz0)*dzL;
        if (pr > 0 && pr < len && Math.abs(-(s.x-sx0)*dzL + (s.z-sz0)*dxL) <= s.radius + (ship.isTitan ? 46 : 32)) {
          applyDamage(s, ship.isTitan ? 255 : 160, 0.48, ship, s.x, 4, s.z);
        }
      }
      if (ship.isPlayer) shake = Math.max(shake, ship.isTitan ? 8.5 : 6.5);
    }
  }

  // Exact 3D ray -> y=0 plane intersection with forward horizon clamp (never flips 180° behind camera!)
  function screenToGround(sx, sy) {
    if (!m4.invert(invVP, vpMat)) return [0, 0];
    const nx = (sx / viewW) * 2 - 1;
    const ny = 1 - (sy / viewH) * 2;
    const pNear = m4.transformVec4(invVP, nx, ny, -1, 1);
    const pFar  = m4.transformVec4(invVP, nx, ny,  1, 1);
    const ox = pNear[0]/pNear[3], oy = pNear[1]/pNear[3], oz = pNear[2]/pNear[3];
    const fx = pFar[0]/pFar[3],   fy = pFar[1]/pFar[3],   fz = pFar[2]/pFar[3];
    const dx = fx - ox, dy = fy - oy, dz = fz - oz;
    const hLen = Math.hypot(dx, dz) || 1;
    const t = dy < -1e-4 ? (-oy / dy) : -1;
    if (t <= 0 || t > 4800) {
      return [ox + (dx / hLen) * 2400, oz + (dz / hLen) * 2400];
    }
    return [ox + dx * t, oz + dz * t];
  }

  function worldToScreen(wx, wy, wz) {
    const c = m4.transformVec4(vpMat, wx, wy, wz, 1);
    if (c[3] <= 0.01) return null;
    return [(c[0]/c[3] * 0.5 + 0.5) * viewW, (0.5 - c[1]/c[3] * 0.5) * viewH, c[3]];
  }

  function updateSim(dt) {
    time += dt;
    if (state !== 'playing') return;
    hitFlash = Math.max(0, hitFlash - dt * 5.2);
    if (hitstop > 0) { hitstop -= dt; return; }
    matchTime += dt;

    for (const s of ships) {
      if (!s.alive) continue;
      s.fireCd = Math.max(0, s.fireCd - dt);
      s.secCd = Math.max(0, s.secCd - dt);
      s.missileCd = Math.max(0, s.missileCd - dt);
      s.missile2Cd = Math.max(0, s.missile2Cd - dt);
      s.flareCd = Math.max(0, s.flareCd - dt);
      s.specialCd = Math.max(0, s.specialCd - dt);
      s.shieldTimer = Math.max(0, s.shieldTimer - dt);
      s.empTimer = Math.max(0, s.empTimer - dt);
      s.ciwsCd = Math.max(0, s.ciwsCd - dt);
      s.recoil = Math.max(0, s.recoil - dt * 5.2);
      const maxFlares = s.isTitan ? 4 : 3;
      if (s.flareCharges < maxFlares) { s.flareRegen += dt; if (s.flareRegen >= 14) { s.flareRegen = 0; s.flareCharges++; } }

      let targetRoll = 0, targetPitch = 0;
      if (s.isPlayer) {
        const hit = screenToGround(mouse.x, mouse.y);
        mouse.wx = hit[0]; mouse.wz = hit[1];
        let aimTo = Math.atan2(mouse.wz - s.z, mouse.wx - s.x);

        // Fire-Control System soft ballistic lead convergence when hovering near enemy or lead pip
        const fcs = findFireControlTarget(s, mouse.x, mouse.y);
        const lockThresh = 105 * (s.fcsMult || 1);
        if (fcs) {
          fcsState = { targetId: fcs.ship.id, leadX: fcs.lead.x, leadZ: fcs.lead.z, locked: fcs.distPx < lockThresh };
          if (fcsState.locked) {
            aimTo = Math.atan2(fcs.lead.z - s.z, fcs.lead.x - s.x);
          }
        } else {
          fcsState = { targetId: null, leadX: 0, leadZ: 0, locked: false };
        }
        const turnD = angleDiff(s.angle, aimTo);

        // Decoupled gyro-stabilized turret slewing (snappy tracking without whipping the heavy station hull!)
        s.aimAngle += clamp(angleDiff(s.aimAngle, aimTo), -s.turretRate * dt, s.turretRate * dt);

        // Heavy weighted hull rotation with smooth angular inertia (zero twitchiness!)
        const wantAngVel = clamp(turnD * 1.45, -s.turnRate, s.turnRate);
        s.angVel = lerp(s.angVel || 0, wantAngVel, Math.min(1, dt * 4.0));
        s.angle += s.angVel * dt;

        const fwd = (keys.has('KeyW')||keys.has('ArrowUp')?1:0) - (keys.has('KeyS')||keys.has('ArrowDown')?1:0);
        const str = (keys.has('KeyD')||keys.has('ArrowRight')?1:0) - (keys.has('KeyA')||keys.has('ArrowLeft')?1:0);
        s.boosting = (keys.has('ShiftLeft')||keys.has('ShiftRight')) && s.fuel > 2 && (fwd !== 0 || str !== 0);
        const bm = s.boosting ? 1.55 : 1.0;
        if (s.boosting) { s.fuel = Math.max(0, s.fuel - 34*dt); s.heat = Math.min(s.heatCap, s.heat + 7*dt); }
        else s.fuel = Math.min(100, s.fuel + 17*dt);

        const fx = Math.cos(s.angle), fz = Math.sin(s.angle), sx = -fz, sz = fx;
        s.vx += (fx*fwd*s.thrust + sx*str*s.strafe)*bm*dt;
        s.vz += (fz*fwd*s.thrust + sz*str*s.strafe)*bm*dt;
        s.thrusting = Math.abs(fwd) > 0 ? 1 : Math.abs(str) > 0 ? 0.55 : 0;
        targetRoll = clamp(str * 0.14 + s.angVel * 0.16, -0.22, 0.22);
        targetPitch = clamp(-fwd * 0.04, -0.07, 0.07);

        const damp = Math.exp(-(s.driftMode ? 0.14 : 1.2) * dt);
        s.vx *= damp; s.vz *= damp;
        s.venting = keys.has('KeyR') && s.heat > 4;
        s.laserActive = false;
        if (mouse.down) firePrimary(s, dt);
        if (s.isTitan && (mouse.down || keys.has('KeyF'))) fireSecondary(s, keys.has('KeyF'));
        if (mouse.rdown || keys.has('KeyE')) fireMissiles(s, 1);
        if (s.isTitan && keys.has('KeyG')) fireMissiles(s, 2);
      } else {
        s.aiSwitchTimer -= dt;
        if (s.aiSwitchTimer <= 0) { s.aiSwitchTimer = 2.0 + Math.random()*2.8; s.aiStrafeDir *= -1; }
        let tgt = null, bd = Infinity;
        for (const o of ships) {
          if (!o.alive || o.team === s.team) continue;
          const d = Math.hypot(o.x - s.x, o.z - s.z);
          if (d < bd) { bd = d; tgt = o; }
        }
        if (tgt) {
          const w = PRIMARY_WEAPONS[s.primary];
          const isBeam = s.primary === 'laser' || s.primary === 'plasma_beam';
          const lt = isBeam ? 0 : Math.min(1.2, bd / (w.speed || 1200));
          const aimTo = Math.atan2(tgt.z + tgt.vz*lt*0.72 - s.z, tgt.x + tgt.vx*lt*0.72 - s.x);
          const diff = angleDiff(s.aimAngle, aimTo);
          s.aimAngle += clamp(diff, -s.turretRate * dt, s.turretRate * dt);
          const wantAngVel = clamp(angleDiff(s.angle, aimTo) * 1.4, -s.turnRate, s.turnRate);
          s.angVel = lerp(s.angVel || 0, wantAngVel, Math.min(1, dt * 3.5));
          s.angle += s.angVel * dt;

          // Maintain dignified orbital gunnery standoff range (never point-blank face-hugging!)
          const pref = isBeam ? 720 : s.primary === 'heavy_cannon' ? 860 : s.isTitan ? 840 : 780;
          const rDir = bd - pref > 95 ? 1 : bd - pref < -120 ? -1 : 0;
          const fx = Math.cos(s.angle), fz = Math.sin(s.angle), sx = -fz, sz = fx;
          s.vx += (sx*s.aiStrafeDir*s.strafe*0.8 + fx*rDir*s.thrust*0.85)*dt;
          s.vz += (sz*s.aiStrafeDir*s.strafe*0.8 + fz*rDir*s.thrust*0.85)*dt;
          s.thrusting = rDir > 0 ? 0.85 : 0.3;
          targetRoll = s.aiStrafeDir * 0.11;
          const damp = Math.exp(-0.9 * dt); s.vx *= damp; s.vz *= damp;
          s.laserActive = false;
          if (Math.abs(diff) < 0.22 && bd < (isBeam ? (w.range || 980) : 1350) && !s.overheated && s.heat < s.heatCap*0.9) firePrimary(s, dt);
          if (s.isTitan && bd < 980 && !s.overheated && s.heat < s.heatCap*0.85) fireSecondary(s, false);
          if (s.missileCd <= 0 && bd < 1760 && Math.abs(diff) < 0.55) fireMissiles(s, 1);
          if (s.isTitan && s.missile2Cd <= 0 && bd < 1720 && Math.abs(diff) < 0.65) fireMissiles(s, 2);
          if (s.flareCharges > 0 && s.flareCd <= 0 && missiles.some(ms => ms.team !== s.team && Math.hypot(ms.x-s.x, ms.z-s.z) < 250)) popFlareAndVent(s);
          if (s.specialCd <= 0 && bd < 980 && Math.abs(diff) < 0.28) triggerSpecial(s);
        }
      }

      s.roll = lerp(s.roll, targetRoll, Math.min(1, dt * 5));
      s.pitch = lerp(s.pitch, targetPitch, Math.min(1, dt * 5));
      s.y3d = Math.sin(time * 1.1 + s.id) * 2.2;

      const sp = Math.hypot(s.vx, s.vz), ms = s.boosting ? s.maxSpeed*1.42 : s.maxSpeed;
      if (sp > ms) { s.vx = s.vx/sp*ms; s.vz = s.vz/sp*ms; }
      s.x += s.vx * dt; s.z += s.vz * dt;
      const dO = Math.hypot(s.x, s.z);
      if (dO > ARENA_RADIUS) { const pull = (dO - ARENA_RADIUS)*2.2; s.vx -= s.x/dO*pull*dt; s.vz -= s.z/dO*pull*dt; }

      const empSlow = s.empTimer > 0 ? 0.55 : 1.0;
      s.heat = Math.max(0, s.heat - s.coolRate * empSlow * (s.venting ? 2.6 : 1.0) * dt);
      if (s.overheated && s.heat <= s.heatCap * 0.35) s.overheated = false;

      // Passive CIWS interception
      if (s.ciwsCd <= 0) {
        for (let i = missiles.length - 1; i >= 0; i--) {
          const m = missiles[i];
          if (m.team === s.team || m.fuse > 0) continue;
          if (Math.hypot(m.x - s.x, m.z - s.z) < (s.isTitan ? 215 : 175)) {
            s.ciwsCd = 0.32 / s.ciwsRate;
            m.hp -= 12 * s.ciwsRate;
            beams.push({ x1: s.x, y1: 6, z1: s.z, x2: m.x, y2: m.y, z2: m.z, color: [1.5, 1.3, 0.7], width: 1.5, life: 0.08, maxLife: 0.08 });
            if (m.hp <= 0) { spawnParticles(m.x, m.y, m.z, 7, { color: [1.6, 0.9, 0.4], size: 10, life: 0.28 }); missiles.splice(i, 1); if (s.isPlayer) stats.intercepts++; }
            break;
          }
        }
      }
    }

    // Ship collision separation
    for (let i = 0; i < ships.length; i++) {
      const a = ships[i]; if (!a.alive) continue;
      for (let j = i+1; j < ships.length; j++) {
        const b = ships[j]; if (!b.alive) continue;
        const dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz), minD = a.radius + b.radius + 8;
        if (d > 0.01 && d < minD) {
          const nx = dx/d, nz = dz/d, p = (minD-d)*0.5;
          a.x -= nx*p; a.z -= nz*p; b.x += nx*p; b.z += nz*p;
        }
      }
    }

    // Projectiles with anti-tunneling swept segment-vs-circle collision check
    for (let i = projectiles.length - 1; i >= 0; i--) {
      const p = projectiles[i]; p.life -= dt;
      if (p.life <= 0) { projectiles.splice(i, 1); continue; }
      const x0 = p.x, z0 = p.z;
      p.px = x0; p.pz = z0;
      p.x += p.vx * dt; p.z += p.vz * dt;
      const sx = p.x - x0, sz = p.z - z0;
      const segLenSq = sx * sx + sz * sz;
      for (const s of ships) {
        if (!s.alive || s.team === p.team) continue;
        const tProj = segLenSq > 1e-4 ? clamp(((s.x - x0) * sx + (s.z - z0) * sz) / segLenSq, 0, 1) : 1;
        const cx = x0 + sx * tProj, cz = z0 + sz * tProj;
        if (Math.hypot(cx - s.x, cz - s.z) <= s.radius + p.radius) {
          applyDamage(s, p.damage, p.armorPen, ships.find(o => o.id === p.ownerId), cx, p.y, cz);
          if (p.emp) {
            s.empTimer = Math.max(s.empTimer, p.emp);
            s.heat = Math.min(s.heatCap, s.heat + 6);
            if (s.shieldTimer > 0) s.shieldTimer = Math.max(0, s.shieldTimer - 0.6);
          }
          projectiles.splice(i, 1); break;
        }
      }
    }

    // Missiles
    for (let i = missiles.length - 1; i >= 0; i--) {
      const m = missiles[i]; m.life -= dt;
      if (m.life <= 0) { missiles.splice(i, 1); continue; }
      if (m.fuse > 0) m.fuse -= dt;
      else {
        let tgt = null;
        if (m.decoyed) {
          let bd = Infinity;
          for (const fl of flares) { if (fl.team === m.team) continue; const d = Math.hypot(fl.x-m.x, fl.z-m.z); if (d < bd) { bd = d; tgt = fl; } }
        } else {
          tgt = ships.find(s => s.id === m.targetId && s.alive) || ships.find(s => s.alive && s.team !== m.team);
        }
        if (tgt) m.angle += clamp(angleDiff(m.angle, Math.atan2(tgt.z-m.z, tgt.x-m.x)), -m.turn*dt, m.turn*dt);
        m.vx = lerp(m.vx, Math.cos(m.angle)*m.speed, Math.min(1, dt*5.2));
        m.vz = lerp(m.vz, Math.sin(m.angle)*m.speed, Math.min(1, dt*5.2));
      }
      m.x += m.vx * dt; m.z += m.vz * dt;
      if (Math.random() < 0.7) {
        particles.push({ x: m.x, y: m.y, z: m.z, vx: (Math.random()-0.5)*10, vy: (Math.random()-0.5)*8, vz: (Math.random()-0.5)*10, color: m.type === 'torpedo' ? [1.5, 0.85, 0.35] : m.type === 'cluster_pod' ? [1.45, 1.05, 0.4] : [0.85, 0.92, 1.0], size: m.type === 'torpedo' ? 10 : 6.5, life: 0.35, maxLife: 0.35 });
      }
      if (m.fuse <= 0) {
        for (const s of ships) {
          if (!s.alive || s.team === m.team) continue;
          if (Math.hypot(m.x-s.x, m.z-s.z) <= s.radius + 8) {
            const owner = ships.find(o => o.id === m.ownerId);
            shockwaves.push({ x: m.x, y: m.y, z: m.z, r: 6, maxR: m.blast, color: [1.5, 0.95, 0.42], life: 0.36, maxLife: 0.36 });
            spawnParticles(m.x, m.y, m.z, 18, { speedMin: 35, speedMax: 185, color: [1.6, 0.85, 0.3], size: 15, life: 0.48 });
            Sound.playExplosion(m.type === 'torpedo' || m.type === 'cluster_pod');
            if (s.isPlayer || (owner && owner.isPlayer)) shake = Math.max(shake, m.type === 'torpedo' ? 12 : m.cluster ? 8 : 4.5);
            for (const v of ships) {
              if (!v.alive || v.team === m.team) continue;
              const d = Math.hypot(v.x-m.x, v.z-m.z);
              if (d <= m.blast + v.radius) applyDamage(v, m.damage * Math.max(0.4, 1 - Math.max(0, d-v.radius)/(m.blast+20)), 0.3, owner, m.x, m.y, m.z);
            }
            if (m.cluster) {
              // Secondary submunition burst rings fanning around impact!
              for (let k = 0; k < 3; k++) {
                const ka = (k / 3) * Math.PI * 2 + Math.random() * 0.5;
                const bx = m.x + Math.cos(ka) * 52, bz = m.z + Math.sin(ka) * 52;
                shockwaves.push({ x: bx, y: m.y, z: bz, r: 4, maxR: 48, color: [1.6, 0.72, 0.25], life: 0.32, maxLife: 0.32 });
                spawnParticles(bx, m.y, bz, 8, { speedMin: 25, speedMax: 110, color: [1.65, 0.78, 0.28], size: 11, life: 0.36 });
                for (const v of ships) {
                  if (!v.alive || v.team === m.team) continue;
                  if (Math.hypot(v.x - bx, v.z - bz) <= 48 + v.radius) applyDamage(v, 24, 0.28, owner, bx, m.y, bz);
                }
              }
            }
            missiles.splice(i, 1); break;
          }
        }
      }
    }

    // Drones, flares, FX
    for (let i = drones.length - 1; i >= 0; i--) {
      const dr = drones[i]; dr.life -= dt;
      const o = ships.find(s => s.id === dr.ownerId && s.alive);
      if (dr.life <= 0 || !o) { drones.splice(i, 1); continue; }
      dr.orbitAng += dt * 1.9;
      dr.x = lerp(dr.x, o.x + Math.cos(dr.orbitAng)*dr.orbitRad, Math.min(1, dt*6));
      dr.z = lerp(dr.z, o.z + Math.sin(dr.orbitAng)*dr.orbitRad, Math.min(1, dt*6));
      dr.fireCd -= dt;
      if (dr.fireCd <= 0) {
        const tgt = ships.find(s => s.alive && s.team !== dr.team && Math.hypot(s.x-dr.x, s.z-dr.z) < 480);
        if (tgt) {
          dr.fireCd = 0.36;
          const a = Math.atan2(tgt.z-dr.z, tgt.x-dr.x);
          projectiles.push({ ownerId: dr.ownerId, team: dr.team, type: 'drone', x: dr.x, px: dr.x, y: dr.y, z: dr.z, pz: dr.z, vx: Math.cos(a)*920, vz: Math.sin(a)*920, damage: 18, armorPen: 0.2, knock: 8, life: 0.9, radius: 2.5, color: [0.65, 1.15, 1.6] });
        }
      }
    }
    for (let i = flares.length - 1; i >= 0; i--) {
      const f = flares[i]; f.life -= dt; f.x += f.vx*dt; f.z += f.vz*dt; f.vx *= Math.exp(-0.9*dt); f.vz *= Math.exp(-0.9*dt);
      if (f.life <= 0) flares.splice(i, 1);
    }
    for (let i = particles.length - 1; i >= 0; i--) {
      const pt = particles[i]; pt.life -= dt; pt.x += pt.vx*dt; pt.y += pt.vy*dt; pt.z += pt.vz*dt;
      pt.vx *= Math.exp(-0.8*dt); pt.vz *= Math.exp(-0.8*dt);
      if (pt.life <= 0) particles.splice(i, 1);
    }
    for (let i = debris.length - 1; i >= 0; i--) {
      const d = debris[i]; d.life -= dt; d.x += d.vx*dt; d.y += d.vy*dt; d.z += d.vz*dt;
      d.rx += d.drx*dt; d.ry += d.dry*dt;
      if (d.life <= 0) debris.splice(i, 1);
    }
    for (let i = beams.length - 1; i >= 0; i--) { beams[i].life -= dt; if (beams[i].life <= 0) beams.splice(i, 1); }
    for (let i = shockwaves.length - 1; i >= 0; i--) {
      const sw = shockwaves[i]; sw.life -= dt;
      sw.r = lerp(sw.maxR, 8, Math.max(0, sw.life / sw.maxLife));
      if (sw.life <= 0) shockwaves.splice(i, 1);
    }
    for (let i = killFeed.length - 1; i >= 0; i--) {
      killFeed[i].life -= dt;
      if (killFeed[i].life <= 0) { killFeed.splice(i, 1); document.getElementById('kill-feed').innerHTML = killFeed.map(k => `<div class="feed-item">${k.text}</div>`).join(''); }
    }
    shake = Math.max(0, shake - dt * 32);
    updateHudLive();
  }

  /* ================================================================
   * 9. MAIN 3D WEBGL2 RENDER PASS
   * ================================================================ */
  const smoothCam = { eye: [-1515, 145, 0], target: [-1090, -10, 0], angle: 0 };

  function renderScene3D(dt = 0.016) {
    const o = ORBITS[config.orbit];
    curBounce = o.bounce;
    curSunDir = o.sunDir;
    const aspect = viewW / Math.max(1, viewH);

    // Camera setup
    let eye = [0, 120, 220], target = [0, 0, 0], fov = 0.78;
    const player = ships.find(s => s.isPlayer);

    if (state === 'hangar') {
      const hk = 1 - Math.exp(-5.5 * dt);
      if (hangarCamGoal.dist !== null) {
        hangarDist = lerp(hangarDist, hangarCamGoal.dist, hk);
        hangarPitch = lerp(hangarPitch, hangarCamGoal.pitch, hk);
        hangarYaw += angleDiff(hangarYaw, hangarCamGoal.yaw) * hk;
        if (Math.abs(hangarDist - hangarCamGoal.dist) < 0.35 &&
            Math.abs(hangarPitch - hangarCamGoal.pitch) < 0.004 &&
            Math.abs(angleDiff(hangarYaw, hangarCamGoal.yaw)) < 0.006) {
          hangarCamGoal.dist = null; hangarCamGoal.pitch = null; hangarCamGoal.yaw = null;
        }
      } else if (!hangarDrag && hangarView === 'ship') {
        hangarYaw += dt * 0.14;
      }
      for (let k = 0; k < 3; k++) {
        smoothHangarTarget[k] = lerp(smoothHangarTarget[k], hangarCamGoal.target[k], hk);
      }
      const tx = smoothHangarTarget[0], ty = smoothHangarTarget[1], tz = smoothHangarTarget[2];
      eye = [
        tx + Math.cos(hangarYaw) * Math.cos(hangarPitch) * hangarDist,
        ty + Math.sin(hangarPitch) * hangarDist + 4,
        tz + Math.sin(hangarYaw) * Math.cos(hangarPitch) * hangarDist
      ];
      target = [tx, ty, tz];
      fov = lerp(0.60, 0.78, clamp((hangarDist - 85) / 280, 0, 1));
    } else {
      const focus = (player && player.alive) ? player : ships.find(s => s.alive);
      if (focus) {
        let wantEye, wantTarget;
        if (camMode === 'chase') {
          // Heavily damped camera angle prevents horizon whip & motion sickness!
          const angStep = angleDiff(smoothCam.angle, focus.angle);
          smoothCam.angle += clamp(angStep * Math.min(1, dt * 1.9), -0.82 * dt, 0.82 * dt);
          const back = focus.isTitan ? 430 : 268, up = focus.isTitan ? 245 : 148;
          const ahead = focus.isTitan ? 210 : 165;
          wantEye = [focus.x - Math.cos(smoothCam.angle)*back, up, focus.z - Math.sin(smoothCam.angle)*back];
          wantTarget = [focus.x + Math.cos(smoothCam.angle)*ahead, -12, focus.z + Math.sin(smoothCam.angle)*ahead];
          fov = focus.boosting ? 0.82 : 0.77;
        } else {
          wantEye = [focus.x, 780, focus.z + 410];
          wantTarget = [focus.x, 0, focus.z - 25];
          fov = 0.76;
        }
        const ek = 1 - Math.exp(-4.6 * dt);
        const tk = 1 - Math.exp(-6.5 * dt);
        for (let k = 0; k < 3; k++) {
          smoothCam.eye[k] = lerp(smoothCam.eye[k], wantEye[k], ek);
          smoothCam.target[k] = lerp(smoothCam.target[k], wantTarget[k], tk);
        }
      }
      const sOff = shake * 0.65;
      eye = [smoothCam.eye[0] + (Math.random()-0.5)*sOff, smoothCam.eye[1] + (Math.random()-0.5)*sOff, smoothCam.eye[2] + (Math.random()-0.5)*sOff];
      target = smoothCam.target;
    }

    curCamPos = eye;
    m4.perspective(projMat, fov, aspect, 4.0, 9200.0);
    m4.lookAt(viewMat, eye, target, [0, 1, 0]);
    m4.mul(vpMat, projMat, viewMat);

    gl.clearColor(0.006, 0.010, 0.022, 1.0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    // ---- PASS 1: 3D STARFIELD ----
    gl.disable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    gl.useProgram(progStar);
    gl.uniformMatrix4fv(locStar.uVP, false, vpMat);
    gl.uniform3fv(locStar.uCamPos, eye);
    gl.bindVertexArray(stars.vao);
    gl.drawArrays(gl.POINTS, 0, stars.count);

    // ---- PASS 2: GIANT CURVED 3D PLANET + RAYLEIGH ATMOSPHERE ----
    const pRad = 1860;
    const pCenter = [eye[0], state === 'hangar' ? -1968 : -2035, eye[2]];
    const planetMat = m4.create();
    m4.fromTRS(planetMat, pCenter[0], pCenter[1], pCenter[2], 0, 0, 0, pRad, pRad, pRad);
    gl.disable(gl.BLEND);
    gl.enable(gl.DEPTH_TEST);
    gl.depthMask(true);
    gl.enable(gl.CULL_FACE);
    gl.cullFace(gl.BACK);

    gl.useProgram(progPlanet);
    gl.uniformMatrix4fv(locPlanet.uModel, false, planetMat);
    gl.uniformMatrix4fv(locPlanet.uVP, false, vpMat);
    gl.uniform3fv(locPlanet.uCamPos, eye);
    gl.uniform3fv(locPlanet.uSunDir, curSunDir);
    gl.uniform3f(locPlanet.uScroll, eye[0] * 0.00045 + time * 0.004, 0, eye[2] * 0.00045 + time * 0.003);
    gl.uniform1f(locPlanet.uTime, time);
    gl.uniform1i(locPlanet.uOrbitMode, o.mode);
    gl.bindVertexArray(meshHiSphere.vao);
    gl.drawElements(gl.TRIANGLES, meshHiSphere.count, gl.UNSIGNED_SHORT, 0);

    // Additive atmosphere outer limb shell (FRONT cull renders inner far shell that hugs the limb seamlessly)
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    gl.depthMask(false);
    gl.cullFace(gl.FRONT);
    const atmoMat = m4.create();
    m4.fromTRS(atmoMat, pCenter[0], pCenter[1], pCenter[2], 0, 0, 0, pRad * 1.075, pRad * 1.075, pRad * 1.075);
    gl.useProgram(progAtmo);
    gl.uniformMatrix4fv(locAtmo.uModel, false, atmoMat);
    gl.uniformMatrix4fv(locAtmo.uVP, false, vpMat);
    gl.uniform3fv(locAtmo.uCamPos, eye);
    gl.uniform3fv(locAtmo.uSunDir, curSunDir);
    gl.uniform3fv(locAtmo.uLimbColor, o.limb);
    gl.bindVertexArray(meshHiSphere.vao);
    gl.drawElements(gl.TRIANGLES, meshHiSphere.count, gl.UNSIGNED_SHORT, 0);
    gl.cullFace(gl.BACK);

    // ---- PASS 3: OPAQUE PBR 3D STATIONS, MISSILES, DRONES & DEBRIS ----
    gl.disable(gl.BLEND);
    gl.depthMask(true);
    gl.useProgram(progPBR);
    bindPBRTextures();
    gl.uniformMatrix4fv(locPBR.uVP, false, vpMat);
    gl.uniform3fv(locPBR.uCamPos, eye);
    gl.uniform3fv(locPBR.uSunDir, curSunDir);
    gl.uniform3fv(locPBR.uEarthBounce, curBounce);

    const identity = m4.create();
    if (state === 'hangar') {
      const preview = {
        id: 99, faction: config.faction, x: 0, z: 0, y3d: Math.sin(time * 0.9) * 2.2,
        angle: 0.25, aimAngle: 0.25 + Math.sin(time * 0.5) * 0.32, secAimAngle: 0.25 + Math.sin(time * 0.65) * 0.35,
        pitch: 0.03, roll: Math.sin(time * 0.4) * 0.04,
        hp: 100, maxHp: 100, heat: (Math.sin(time * 0.65) * 0.5 + 0.5) * 44, heatCap: 100,
        primary: config.primary, secondary: config.secondary,
        missile: config.missile, missile2: config.missile2,
        util: config.util, util2: config.util2,
        recoil: 0, venting: false
      };
      renderStation3D(preview, 1.38, time);
    } else {
      for (const s of ships) if (s.alive) renderStation3D(s, 1, time);

      // Multi-part 3D Missiles (distinct silhouettes matching each launcher pod!)
      for (const m of missiles) {
        const fc = FACTIONS[m.faction];
        const M = m4.create();
        m4.fromTRS(M, m.x, m.y, m.z, 0, -m.angle, 0, 0.68, 0.68, 0.68);
        if (m.type === 'torpedo') {
          drawPBRPart(M, meshCyl, -0.4, 0, 0, 0, 0, 0, 10.6, 4.1, 4.1, 0, [0.88,0.91,0.94], fc.stripeRGB, 0.42, 0.30);
          drawPBRPart(M, meshCyl, -2.5, 0, 0, 0, 0, 0, 2.8, 4.3, 4.3, 2, fc.goldRGB, fc.goldRGB, 0.94, 0.24);
          drawPBRPart(M, meshCyl,  1.8, 0, 0, 0, 0, 0, 1.8, 4.25, 4.25, 6, [0.92,0.46,0.12], fc.goldRGB, 0.34, 0.30);
          drawPBRPart(M, meshRing, 4.0, 0, 0, 0, 0, 0, 0.9, 4.5, 4.5, 1, [0.74,0.78,0.84], fc.goldRGB, 0.90, 0.28);
          drawPBRPart(M, meshCone, 7.0, 0, 0, 0, 0, 0, 4.6, 4.05, 4.05, 5, [0.24,0.28,0.34], fc.goldRGB, 0.88, 0.26);
          drawPBRPart(M, meshSphere, 9.2, 0, 0, 0, 0, 0, 0.72, 0.72, 0.72, 8, [0.1,0.24,0.36], fc.goldRGB, 0.92, 0.06);
          drawPBRPart(M, meshNozzle, -6.8, 0, 0, 0, 0, 0, 2.8, 3.0, 3.0, 5, [0.22,0.24,0.28], fc.goldRGB, 0.9, 0.3);
          drawPBRPart(M, meshBox, -4.4, 0, 0, 0, 0, 0, 3.2, 0.45, 7.8, 5, [0.28,0.32,0.38], fc.stripeRGB, 0.84, 0.36);
          drawPBRPart(M, meshBox, -4.4, 0, 0, 0, 0, 0, 3.2, 7.8, 0.45, 5, [0.28,0.32,0.38], fc.stripeRGB, 0.84, 0.36);
        } else if (m.type === 'darts2') {
          drawPBRPart(M, meshCyl, -0.8, 0, 0, 0, 0, 0, 9.8, 1.55, 1.55, 1, [0.80,0.84,0.90], fc.goldRGB, 0.92, 0.22);
          drawPBRPart(M, meshRing, -3.2, 0, 0, 0, 0, 0, 0.7, 2.1, 2.1, 5, [0.28,0.32,0.38], fc.stripeRGB, 0.86, 0.32);
          drawPBRPart(M, meshRing,  2.6, 0, 0, 0, 0, 0, 0.7, 2.1, 2.1, 6, fc.stripeRGB, fc.goldRGB, 0.36, 0.28);
          drawPBRPart(M, meshCone,  6.8, 0, 0, 0, 0, 0, 5.8, 1.52, 1.52, 1, [0.92,0.95,0.98], fc.goldRGB, 0.96, 0.16);
          drawPBRPart(M, meshNozzle, -6.5, 0, 0, 0, 0, 0, 1.8, 1.55, 1.55, 5, [0.20,0.22,0.26], fc.goldRGB, 0.88, 0.30);
          drawPBRPart(M, meshBox, -4.2, 0, 0, 0, 0, 0, 3.6, 0.28, 4.4, 5, [0.30,0.34,0.40], fc.stripeRGB, 0.84, 0.34);
          drawPBRPart(M, meshBox, -4.2, 0, 0, 0, 0, 0, 3.6, 4.4, 0.28, 5, [0.30,0.34,0.40], fc.stripeRGB, 0.84, 0.34);
        } else if (m.type === 'swarm4') {
          drawPBRPart(M, meshCyl, -0.3, 0, 0, 0, 0, 0, 6.2, 1.85, 1.85, 0, [0.90,0.92,0.95], fc.stripeRGB, 0.42, 0.32);
          drawPBRPart(M, meshCyl,  0.4, 0, 0, 0, 0, 0, 1.4, 1.98, 1.98, 6, fc.stripeRGB, fc.goldRGB, 0.32, 0.30);
          drawPBRPart(M, meshCone, 4.1, 0, 0, 0, 0, 0, 2.8, 1.82, 1.82, 5, [0.24,0.28,0.34], fc.goldRGB, 0.86, 0.28);
          drawPBRPart(M, meshNozzle, -3.9, 0, 0, 0, 0, 0, 1.4, 1.45, 1.45, 5, [0.2,0.22,0.26], fc.goldRGB, 0.86, 0.34);
          drawPBRPart(M, meshBox, -2.6, 0, 0, 0, 0, 0, 2.0, 0.32, 4.6, 5, [0.30,0.34,0.40], fc.stripeRGB, 0.82, 0.36);
          drawPBRPart(M, meshBox, -2.6, 0, 0, 0, 0, 0, 2.0, 4.6, 0.32, 5, [0.30,0.34,0.40], fc.stripeRGB, 0.82, 0.36);
        } else if (m.type === 'cruise_salvo' || m.type === 'cluster_pod') {
          const isCl = m.type === 'cluster_pod';
          drawPBRPart(M, meshCyl, -0.4, 0, 0, 0, 0, 0, 9.6, isCl ? 3.2 : 2.6, isCl ? 3.2 : 2.6, 0, [0.88,0.91,0.95], fc.stripeRGB, 0.42, 0.30);
          drawPBRPart(M, meshCyl,  0.8, 0, 0, 0, 0, 0, 2.0, isCl ? 3.4 : 2.8, isCl ? 3.4 : 2.8, isCl ? 2 : 6, isCl ? fc.goldRGB : fc.stripeRGB, fc.goldRGB, 0.85, 0.24);
          drawPBRPart(M, meshCone, 6.2, 0, 0, 0, 0, 0, 4.2, isCl ? 3.1 : 2.5, isCl ? 3.1 : 2.5, 5, [0.24,0.28,0.34], fc.goldRGB, 0.88, 0.26);
          drawPBRPart(M, meshNozzle, -6.2, 0, 0, 0, 0, 0, 2.4, 2.4, 2.4, 5, [0.22,0.24,0.28], fc.goldRGB, 0.88, 0.30);
          drawPBRPart(M, meshBox, -1.6, 0, 0, 0, 0, 0, 2.6, 0.35, isCl ? 7.2 : 9.4, 5, [0.32,0.36,0.42], fc.stripeRGB, 0.84, 0.34);
          drawPBRPart(M, meshBox, -3.6, 0, 0, 0, 0, 0, 2.2, 6.4, 0.35, 5, [0.32,0.36,0.42], fc.stripeRGB, 0.84, 0.34);
        } else {
          // hj_twin hypersonic anti-ship missile
          drawPBRPart(M, meshCyl, -0.3, 0, 0, 0, 0, 0, 8.2, 2.5, 2.5, 0, [0.91,0.93,0.96], fc.stripeRGB, 0.44, 0.30);
          drawPBRPart(M, meshCyl, -1.8, 0, 0, 0, 0, 0, 1.6, 2.66, 2.66, 2, fc.goldRGB, fc.goldRGB, 0.94, 0.24);
          drawPBRPart(M, meshCyl,  1.6, 0, 0, 0, 0, 0, 1.8, 2.62, 2.62, 6, fc.stripeRGB, fc.goldRGB, 0.32, 0.30);
          drawPBRPart(M, meshCone, 5.5, 0, 0, 0, 0, 0, 3.8, 2.48, 2.48, 5, [0.24,0.28,0.34], fc.goldRGB, 0.86, 0.26);
          drawPBRPart(M, meshSphere, 7.4, 0, 0, 0, 0, 0, 0.48, 0.48, 0.48, 8, [0.1,0.24,0.36], fc.goldRGB, 0.92, 0.06);
          drawPBRPart(M, meshNozzle, -5.2, 0, 0, 0, 0, 0, 2.0, 2.0, 2.0, 5, [0.22,0.24,0.28], fc.goldRGB, 0.88, 0.30);
          drawPBRPart(M, meshBox, -3.4, 0, 0, 0, 0, 0, 3.0, 0.38, 6.2, 5, [0.30,0.34,0.40], fc.stripeRGB, 0.82, 0.36);
          drawPBRPart(M, meshBox, -3.4, 0, 0, 0, 0, 0, 3.0, 6.2, 0.38, 5, [0.30,0.34,0.40], fc.stripeRGB, 0.82, 0.36);
        }
      }
      // 3D Escort CubeSat Drones (gold bus + optical sensor + mini gun + nozzle + twin solar paddles)
      for (const dr of drones) {
        const D = m4.create();
        const yaw = dr.orbitAng + Math.PI * 0.5;
        m4.fromTRS(D, dr.x, dr.y, dr.z, 0, -yaw, Math.sin(time * 3 + dr.orbitAng) * 0.12, 1, 1, 1);
        drawPBRPart(D, meshBox, 0, 0, 0, 0, 0, 0, 5.8, 5.2, 5.2, 2, [0.92,0.74,0.32], [0.2,0.5,0.9], 0.92, 0.26);
        drawPBRPart(D, meshBox, 0, 0.1, 0, 0, 0, 0, 6.2, 1.4, 5.6, 5, [0.32,0.36,0.44], [0.2,0.5,0.9], 0.84, 0.34);
        drawPBRPart(D, meshCyl, 3.4, 0.4, 0, 0, 0, 0, 1.6, 2.4, 2.4, 1, [0.76,0.8,0.86], [0.2,0.5,0.9], 0.9, 0.26);
        drawPBRPart(D, meshSphere, 4.1, 0.4, 0, 0, 0, 0, 0.95, 0.95, 0.95, 8, [0.08,0.22,0.36], [0.2,0.5,0.9], 0.92, 0.06);
        drawPBRPart(D, meshCyl, 2.2, -2.5, 0, 0, 0, 0, 6.2, 0.95, 0.95, 1, [0.78,0.82,0.88], [0.9,0.72,0.3], 0.9, 0.26);
        drawPBRPart(D, meshNozzle, -3.9, 0, 0, 0, 0, 0, 2.2, 2.4, 2.4, 5, [0.22,0.25,0.30], [0.9,0.72,0.3], 0.88, 0.30);
        drawPBRPart(D, meshCyl, 0, 0, 0, 0, Math.PI * 0.5, 0, 21.0, 0.65, 0.65, 1, [0.78,0.82,0.88], [0.9,0.72,0.3], 0.88, 0.30);
        for (const sgn of [-1, 1]) {
          drawPBRPart(D, meshBox, 0, 0, sgn * 7.8, 0, 0, 0, 3.2, 0.35, 8.8, 3, [0.14,0.24,0.48], [0.85,0.68,0.28], 0.35, 0.16, 0, 0, [0,0,0], 1, 2);
        }
      }
      // 3D Tumbling Wreckage Debris
      for (const db of debris) {
        drawPBRPart(identity, meshBox, db.x, db.y, db.z, db.rx, db.ry, db.rz, db.sx, db.sy, db.sz, 1, db.color, db.color, 0.78, 0.40);
      }
    }

    // ---- PASS 4: ADDITIVE VOLUMETRIC FX (PLUMES, BEAMS, SHELLS, EXPLOSIONS, SHIELDS) ----
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    gl.depthMask(false);
    gl.disable(gl.CULL_FACE);
    gl.useProgram(progFX);
    gl.uniformMatrix4fv(locFX.uVP, false, vpMat);
    gl.uniform3fv(locFX.uCamPos, eye);

    // Thruster plumes seated strictly inside each bell nozzle exit rim (supports staggered multi-depth clusters!)
    const drawPlumes = (s, scale = 1) => {
      const fx = Math.cos(s.angle), fz = Math.sin(s.angle), sx = -fz, sz = fx;
      const len = (20 + s.thrusting * 26 + (s.boosting ? 24 : 0)) * (FACTIONS[s.faction]?.isTitan ? 1.38 : 1.0) * scale * (0.9 + Math.random()*0.2);
      const col = s.boosting ? [1.65, 0.94, 0.38] : [0.42, 0.80, 1.55];
      const PLUME_CFG = {
        cn: [[38.1, -4.0, 4.2], [38.1, 4.0, 4.2]],
        us: [[30.45, -4.4, 4.4], [30.45, 4.4, 4.4]],
        ru: [[37.0, -5.2, 3.9], [37.0, 0, 3.9], [37.0, 5.2, 3.9]],
        eu: [[25.8, -10.0, 4.1], [25.8, 10.0, 4.1]],
        cn_titan: [[67.2, -30, 6.2], [67.2, -18, 6.2], [67.2, -6, 6.2], [67.2, 6, 6.2], [67.2, 18, 6.2], [67.2, 30, 6.2]],
        us_titan: [[85.15, -36, 6.5], [85.15, -28, 6.5], [85.15, -20, 6.5], [85.15, 20, 6.5], [85.15, 28, 6.5], [85.15, 36, 6.5]],
        ru_titan: [[78.15, -24, 6.8], [78.15, -14, 6.8], [78.15, -4.5, 6.8], [78.15, 4.5, 6.8], [78.15, 14, 6.8], [78.15, 24, 6.8]],
        eu_titan: [[83.3, -5.4, 6.2], [83.3, 5.4, 6.2], [63.65, -19.0, 4.8], [63.65, 19.0, 4.8], [56.8, -36.0, 5.9], [56.8, 36.0, 5.9]]
      };
      const nozzles = PLUME_CFG[s.faction] || PLUME_CFG.cn;
      for (const [backD, off, baseD] of nozzles) {
        const pDiam = baseD * scale;
        const bx = s.x - fx*backD*scale + sx*off*scale;
        const bz = s.z - fz*backD*scale + sz*off*scale;
        const pm = m4.create();
        m4.fromTRS(pm, bx - fx*len*0.49, (s.y3d||0), bz - fz*len*0.49, 0, -s.angle + Math.PI, 0, len, pDiam, pDiam);
        drawFxMesh(meshCone, pm, col, s.boosting ? 1.12 : 0.72, 3);
      }
    };
    if (state === 'hangar') {
      drawPlumes({ faction: config.faction, x:0, z:0, y3d: Math.sin(time*0.9)*2.2, angle: 0.25, thrusting: 0.35, boosting: false }, 1.38);
    } else {
      for (const s of ships) {
        if (!s.alive) continue;
        if (s.thrusting > 0.05) drawPlumes(s, 1);
        if (s.shieldTimer > 0) {
          const sm = m4.create();
          const sr = s.isTitan ? 96 : 48, sy = s.isTitan ? 56 : 28;
          m4.fromTRS(sm, s.x, 0, s.z, 0, 0, 0, sr, sy, sr);
          drawFxMesh(meshSphere, sm, [1.5, 0.92, 0.28], 0.85, 2);
        }
        if (s.laserActive) {
          const md = s.isTitan ? 58 : 32;
          const isPlasma = s.primary === 'plasma_beam';
          const mx = s.x + Math.cos(s.aimAngle)*md, mz = s.z + Math.sin(s.aimAngle)*md;
          const dist = Math.hypot(s.laserEndX - mx, s.laserEndZ - mz);
          const ang = Math.atan2(s.laserEndZ - mz, s.laserEndX - mx);
          const my = s.isTitan ? 9.2 : 7.5;
          const bm = m4.create();
          m4.fromTRS(bm, (mx + s.laserEndX)*0.5, my, (mz + s.laserEndZ)*0.5, 0, -ang, 0, dist, isPlasma ? 2.4 : 1.4, isPlasma ? 2.4 : 1.4);
          drawFxMesh(meshCyl, bm, isPlasma ? [1.15, 1.45, 2.5] : [0.85, 1.65, 2.4], 0.95, 1);
          const gm = m4.create();
          m4.fromTRS(gm, (mx + s.laserEndX)*0.5, my, (mz + s.laserEndZ)*0.5, 0, -ang, 0, dist, isPlasma ? 6.0 : 3.6, isPlasma ? 6.0 : 3.6);
          drawFxMesh(meshCyl, gm, isPlasma ? [0.52, 0.45, 1.65] : [0.22, 0.78, 1.5], 0.38, 1);
        }
      }
      // Sleek tapered glowing railgun/cannon tracer darts (no blocky rectangles!)
      for (const p of projectiles) {
        const ang = Math.atan2(p.vz, p.vx);
        const len = p.type === 'ap_salvo' ? 38 : p.type === 'gauss_twin' ? 34 : p.type === 'heavy_cannon' ? 28 : 22;
        const rad = p.type === 'gauss_twin' ? 2.9 : p.type === 'heavy_cannon' ? 2.6 : p.type === 'railgun' ? 1.8 : 1.3;
        const pm = m4.create();
        m4.fromTRS(pm, p.x, p.y, p.z, 0, -ang, 0, len, rad, rad);
        drawFxMesh(meshCone, pm, p.color, 0.95, 3);
        const core = m4.create();
        m4.fromTRS(core, p.x + Math.cos(ang)*len*0.18, p.y, p.z + Math.sin(ang)*len*0.18, 0, -ang, 0, len*0.55, rad*0.52, rad*0.52);
        drawFxMesh(meshCyl, core, [1.8, 1.5, 1.0], 0.9, 1);
        drawFxMesh(meshQuad, billboardMat(p.x + Math.cos(ang)*len*0.3, p.y, p.z + Math.sin(ang)*len*0.3, rad * 4.5), p.color, 0.65, 0);
      }
      // Beams
      for (const b of beams) {
        const a = Math.max(0, b.life / b.maxLife);
        const dist = Math.hypot(b.x2 - b.x1, b.z2 - b.z1);
        const ang = Math.atan2(b.z2 - b.z1, b.x2 - b.x1);
        const bm = m4.create();
        m4.fromTRS(bm, (b.x1+b.x2)*0.5, b.y1, (b.z1+b.z2)*0.5, 0, -ang, 0, dist, b.width*a, b.width*a);
        drawFxMesh(meshCyl, bm, b.color, a, 1);
      }
      // Shockwave spheres
      for (const sw of shockwaves) {
        const a = Math.max(0, sw.life / sw.maxLife);
        const sm = m4.create();
        m4.fromTRS(sm, sw.x, sw.y, sw.z, 0, 0, 0, sw.r, sw.r*0.7, sw.r);
        drawFxMesh(meshSphere, sm, sw.color, a * 0.95, 2);
      }
      // Flares
      for (const fl of flares) {
        drawFxMesh(meshQuad, billboardMat(fl.x, fl.y, fl.z, 18 + Math.random()*6), [1.7, 1.3, 0.55], 1.0, 0);
      }
      // Billboards / Particles
      for (const pt of particles) {
        const a = clamp(pt.life / pt.maxLife, 0, 1);
        drawFxMesh(meshQuad, billboardMat(pt.x, pt.y, pt.z, pt.size * (1.2 - a * 0.3)), pt.color, a, 0);
      }
    }

    // Subtle orbital sun bloom disc in sky
    const sunWorld = [eye[0] + curSunDir[0]*3400, eye[1] + curSunDir[1]*3400, eye[2] + curSunDir[2]*3400];
    drawFxMesh(meshQuad, billboardMat(sunWorld[0], sunWorld[1], sunWorld[2], 760), [1.45, 1.32, 1.15], 0.95, 0);
  }

  /* ================================================================
   * 10. 2D TACTICAL HUD OVERLAY (PROJECTED FROM 3D SPACE!)
   * ================================================================ */
  function renderHUD2D() {
    hctx.clearRect(0, 0, viewW, viewH);
    if (state !== 'playing') return;

    const player = ships.find(s => s.isPlayer);
    if (!player) return;

    // Projected 3D ship callsigns, HP bars & off-screen directional chevrons
    for (const s of ships) {
      if (!s.alive) continue;
      const proj = worldToScreen(s.x, 36, s.z);
      const f = FACTIONS[s.faction];
      const isFriend = s.team === player.team;

      if (!proj || proj[0] < 24 || proj[0] > viewW - 24 || proj[1] < 24 || proj[1] > viewH - 24) {
        if (isFriend) continue;
        // Off-screen edge indicator
        const sx = proj ? proj[0] : viewW*0.5 + (s.x - player.x);
        const sy = proj ? proj[1] : viewH*0.5 + (s.z - player.z);
        const ang = Math.atan2(sy - viewH*0.5, sx - viewW*0.5);
        const pad = 42, maxX = viewW*0.5 - pad, maxY = viewH*0.5 - pad;
        const c = Math.cos(ang), sn = Math.sin(ang);
        const sc = Math.min(Math.abs(c)>0.001 ? maxX/Math.abs(c) : Infinity, Math.abs(sn)>0.001 ? maxY/Math.abs(sn) : Infinity);
        const ix = viewW*0.5 + c*sc, iy = viewH*0.5 + sn*sc;
        const km = Math.round(Math.hypot(s.x-player.x, s.z-player.z)*0.12);
        hctx.save();
        hctx.translate(ix, iy); hctx.rotate(ang);
        hctx.fillStyle = f.color;
        hctx.beginPath(); hctx.moveTo(9,0); hctx.lineTo(-6,-6); hctx.lineTo(-3,0); hctx.lineTo(-6,6); hctx.closePath(); hctx.fill();
        hctx.restore();
        hctx.save();
        hctx.font = '700 10px ui-monospace, Menlo, monospace';
        hctx.fillStyle = f.color; hctx.textAlign = 'center';
        hctx.fillText(`${f.code} ${km}km`, ix - c*38, iy - sn*22 + 3);
        hctx.restore();
        continue;
      }

      const [px, py] = proj;
      const bw = 58;
      hctx.save();
      hctx.font = '700 10.5px ui-monospace, Menlo, monospace';
      hctx.textAlign = 'center';
      hctx.fillStyle = s.isPlayer ? '#f0a846' : isFriend ? '#7de0b4' : f.color;
      const kmTxt = s.isPlayer ? '' : ` ${Math.round(Math.hypot(s.x-player.x, s.z-player.z)*0.12)}km`;
      hctx.fillText(s.callsign + kmTxt, px, py - 8);
      hctx.fillStyle = 'rgba(5,10,18,0.75)';
      hctx.fillRect(px - bw/2, py - 4, bw, 4);
      hctx.fillStyle = s.isPlayer ? '#3fb984' : isFriend ? '#5bd0a0' : f.color;
      hctx.fillRect(px - bw/2, py - 4, bw * clamp(s.hp/s.maxHp, 0, 1), 4);
      if (s.overheated) {
        hctx.fillStyle = '#ff6b4a'; hctx.font = '700 10px sans-serif';
        hctx.fillText('过热锁定', px, py + 12);
      }
      hctx.restore();
    }

    // Exact quadratic ballistic lead pip + dashed vector line + FCS lock indicator
    if (player.alive && player.primary !== 'laser' && player.primary !== 'plasma_beam') {
      const w = PRIMARY_WEAPONS[player.primary];
      let targetShip = fcsState.targetId ? ships.find(s => s.id === fcsState.targetId && s.alive) : null;
      let lead = null;
      if (!targetShip) {
        // Fallback: always guide player toward closest enemy in forward screen view
        let bd = Infinity;
        for (const s of ships) {
          if (!s.alive || s.team === player.team) continue;
          const sc = worldToScreen(s.x, 4, s.z);
          if (!sc || sc[0] < 0 || sc[0] > viewW || sc[1] < 0 || sc[1] > viewH) continue;
          const dPx = Math.hypot(sc[0] - mouse.x, sc[1] - mouse.y);
          if (dPx < bd) { bd = dPx; targetShip = s; }
        }
      }
      if (targetShip) {
        lead = solveLeadTarget(player.x, player.z, targetShip.x, targetShip.z, targetShip.vx, targetShip.vz, w.speed || 2000);
        const sp = worldToScreen(targetShip.x, 4, targetShip.z);
        const lp = worldToScreen(lead.x, 6, lead.z);
        if (lp) {
          hctx.save();
          if (sp) {
            hctx.strokeStyle = fcsState.locked ? 'rgba(255,190,82,0.72)' : 'rgba(240,168,70,0.38)';
            hctx.lineWidth = 1.2;
            hctx.setLineDash([4, 4]);
            hctx.beginPath(); hctx.moveTo(sp[0], sp[1]); hctx.lineTo(lp[0], lp[1]); hctx.stroke();
            hctx.setLineDash([]);
            if (fcsState.locked) {
              hctx.strokeStyle = 'rgba(255,190,82,0.92)'; hctx.lineWidth = 1.5;
              const r = 15;
              hctx.beginPath();
              hctx.moveTo(sp[0]-r, sp[1]-r+5); hctx.lineTo(sp[0]-r, sp[1]-r); hctx.lineTo(sp[0]-r+5, sp[1]-r);
              hctx.moveTo(sp[0]+r-5, sp[1]-r); hctx.lineTo(sp[0]+r, sp[1]-r); hctx.lineTo(sp[0]+r, sp[1]-r+5);
              hctx.moveTo(sp[0]-r, sp[1]+r-5); hctx.lineTo(sp[0]-r, sp[1]+r); hctx.lineTo(sp[0]-r+5, sp[1]+r);
              hctx.moveTo(sp[0]+r-5, sp[1]+r); hctx.lineTo(sp[0]+r, sp[1]+r); hctx.lineTo(sp[0]+r, sp[1]+r-5);
              hctx.stroke();
            }
          }
          hctx.strokeStyle = fcsState.locked ? 'rgba(255,204,96,0.98)' : 'rgba(240,168,70,0.88)';
          hctx.lineWidth = fcsState.locked ? 1.8 : 1.4;
          hctx.beginPath(); hctx.arc(lp[0], lp[1], fcsState.locked ? 8.5 : 7, 0, Math.PI*2); hctx.stroke();
          hctx.beginPath();
          hctx.moveTo(lp[0]-13, lp[1]); hctx.lineTo(lp[0]-5, lp[1]);
          hctx.moveTo(lp[0]+5, lp[1]);  hctx.lineTo(lp[0]+13, lp[1]);
          hctx.moveTo(lp[0], lp[1]-13); hctx.lineTo(lp[0], lp[1]-5);
          hctx.moveTo(lp[0], lp[1]+5);  hctx.lineTo(lp[0], lp[1]+13);
          hctx.stroke();
          if (fcsState.locked) {
            hctx.fillStyle = 'rgba(255,204,96,0.95)';
            hctx.font = '700 10px sans-serif';
            hctx.textAlign = 'center';
            hctx.fillText(`火控锁定 ${lead.t.toFixed(2)}s`, lp[0], lp[1] + 22);
          }
          hctx.restore();
        }
      }
    }

    // Projected hull bow heading vs turret aim indicator (converges onto FCS range when locked!)
    if (player.alive) {
      const bow = worldToScreen(player.x + Math.cos(player.angle)*140, 4, player.z + Math.sin(player.angle)*140);
      if (bow) {
        hctx.save();
        hctx.translate(bow[0], bow[1]);
        hctx.rotate(Math.PI / 4);
        hctx.strokeStyle = 'rgba(130, 210, 175, 0.72)';
        hctx.lineWidth = 1.4;
        hctx.strokeRect(-4, -4, 8, 8);
        hctx.restore();
      }
      const aimDist = fcsState.locked ? Math.max(180, Math.hypot(fcsState.leadX - player.x, fcsState.leadZ - player.z)) : 260;
      const aimTip = worldToScreen(player.x + Math.cos(player.aimAngle)*aimDist, 7.5, player.z + Math.sin(player.aimAngle)*aimDist);
      if (aimTip) {
        hctx.save();
        hctx.strokeStyle = fcsState.locked ? 'rgba(105, 240, 175, 0.95)' : 'rgba(240, 168, 70, 0.78)';
        hctx.lineWidth = fcsState.locked ? 1.8 : 1.3;
        hctx.beginPath(); hctx.arc(aimTip[0], aimTip[1], fcsState.locked ? 4 : 5, 0, Math.PI * 2); hctx.stroke();
        hctx.restore();
      }
    }

    // Crosshair + heat radial arc + crisp hit-marker X flash
    if (player.alive) {
      const heat = clamp(player.heat / player.heatCap, 0, 1);
      hctx.save();
      hctx.translate(mouse.x, mouse.y);
      hctx.strokeStyle = player.overheated ? '#ff5947' : fcsState.locked ? 'rgba(255,212,118,0.95)' : 'rgba(235,244,252,0.88)';
      hctx.lineWidth = 1.4;
      hctx.beginPath();
      hctx.moveTo(-12,0); hctx.lineTo(-5,0); hctx.moveTo(5,0); hctx.lineTo(12,0);
      hctx.moveTo(0,-12); hctx.lineTo(0,-5); hctx.moveTo(0,5); hctx.lineTo(0,12);
      hctx.stroke();
      if (hitFlash > 0.02) {
        hctx.strokeStyle = `rgba(255, 118, 72, ${Math.min(1, hitFlash)})`;
        hctx.lineWidth = 2.1;
        hctx.beginPath();
        for (const [sx, sy] of [[-1,-1],[1,-1],[-1,1],[1,1]]) {
          hctx.moveTo(sx * 5, sy * 5); hctx.lineTo(sx * (11 + (1 - hitFlash) * 4), sy * (11 + (1 - hitFlash) * 4));
        }
        hctx.stroke();
      }
      if (heat > 0.04) {
        hctx.strokeStyle = heat > 0.78 ? '#ff5242' : heat > 0.45 ? '#f0a846' : '#65b8ff';
        hctx.lineWidth = 2.2;
        hctx.beginPath(); hctx.arc(0, 0, 17, -Math.PI/2, -Math.PI/2 + Math.PI*2*heat); hctx.stroke();
      }
      hctx.restore();
    }

    // Radar minimap
    const w = radarCanvas.width, c = w/2, r = c-4, sc = r / ARENA_RADIUS;
    rctx.clearRect(0, 0, w, w);
    rctx.fillStyle = 'rgba(6,12,22,0.88)'; rctx.beginPath(); rctx.arc(c,c,r,0,Math.PI*2); rctx.fill();
    rctx.strokeStyle = 'rgba(130,170,210,0.22)'; rctx.lineWidth = 1.5;
    rctx.beginPath(); rctx.arc(c,c,r*0.5,0,Math.PI*2); rctx.stroke();
    rctx.beginPath(); rctx.arc(c,c,r*0.98,0,Math.PI*2); rctx.stroke();
    rctx.beginPath(); rctx.moveTo(c-r,c); rctx.lineTo(c+r,c); rctx.moveTo(c,c-r); rctx.lineTo(c,c+r); rctx.stroke();
    for (const ms of missiles) { rctx.fillStyle = '#ffd166'; rctx.fillRect(c+ms.x*sc-2, c+ms.z*sc-2, 4, 4); }
    for (const s of ships) {
      if (!s.alive) continue;
      rctx.fillStyle = s.isPlayer ? '#3fb984' : s.team === player.team ? '#73e2b2' : FACTIONS[s.faction].color;
      rctx.beginPath(); rctx.arc(c+s.x*sc, c+s.z*sc, s.isPlayer ? 6 : 5, 0, Math.PI*2); rctx.fill();
    }
  }

  /* ================================================================
   * 11. DOM UI BINDING & HANGAR
   * ================================================================ */
  function renderHudScoreHeader() {
    const el = document.getElementById('hud-score-strip');
    const teams = [...new Set(ships.map(s => s.team))];
    const parts = teams.map(t => {
      const ts = ships.filter(s => s.team === t);
      const f = FACTIONS[ts[0].faction];
      const dots = ts.map(s => `<span class="pip-dot ${s.alive ? '' : 'dead'}"></span>`).join('');
      return `<div class="faction-pip-group" style="--f-color:${f.color}"><span>${f.code}</span><div class="pip-dots">${dots}</div></div>`;
    });
    const mm = String(Math.floor(matchTime/60)).padStart(2,'0'), ss = String(Math.floor(matchTime%60)).padStart(2,'0');
    el.innerHTML = `${parts.slice(0, Math.ceil(parts.length/2)).join('')}<span class="hud-timer" id="hud-clock">${mm}:${ss}</span>${parts.slice(Math.ceil(parts.length/2)).join('')}`;
  }

  function updateHudLive() {
    const clock = document.getElementById('hud-clock');
    if (clock) clock.textContent = `${String(Math.floor(matchTime/60)).padStart(2,'0')}:${String(Math.floor(matchTime%60)).padStart(2,'0')}`;
    const p = ships.find(s => s.isPlayer);
    if (!p) return;
    const isT = !!p.isTitan;
    document.getElementById('hud-ship-panel').classList.toggle('titan-hud', isT);
    document.getElementById('hud-abilities').classList.toggle('titan-ab', isT);
    document.getElementById('ab-secondary').classList.toggle('hidden', !isT);
    document.getElementById('ab-missile2').classList.toggle('hidden', !isT);
    document.getElementById('kh-titan').style.display = isT ? 'inline' : 'none';
    document.getElementById('hud-keyhint').classList.toggle('titan-kh', isT);

    document.getElementById('hud-callsign').textContent = `${p.callsign} · ${FACTIONS[p.faction].short}${isT ? ' [T]' : ''}`;
    const sas = document.getElementById('hud-sas');
    sas.textContent = p.empTimer > 0 ? 'EMP 受扰' : p.driftMode ? '惯性漂移' : 'SAS 稳定';
    sas.className = 'sas-tag' + ((p.driftMode || p.empTimer > 0) ? ' drift' : '');
    const hpPct = clamp(p.hp/p.maxHp, 0, 1)*100;
    document.getElementById('hud-hp-txt').textContent = `${Math.ceil(p.hp)} / ${p.maxHp}`;
    const hb = document.getElementById('hud-hp-bar');
    hb.style.width = hpPct + '%'; hb.style.background = hpPct > 55 ? '#3fb984' : hpPct > 28 ? '#f0a846' : '#e5534b';
    const heatPct = clamp(p.heat/p.heatCap, 0, 1)*100;
    document.getElementById('hud-heat-txt').textContent = p.overheated ? '过热锁定!' : `${Math.round(heatPct)}%`;
    const tb = document.getElementById('hud-heat-bar');
    tb.style.width = heatPct + '%'; tb.style.background = p.overheated || heatPct > 80 ? '#ff5945' : heatPct > 48 ? '#f0a846' : '#4da3ff';
    document.getElementById('hud-fuel-txt').textContent = `${Math.round(p.fuel)}%`;
    document.getElementById('hud-fuel-bar').style.width = p.fuel + '%';

    document.getElementById('ab-missile-name').textContent = MISSILES[p.missile].short;
    document.getElementById('ab-missile-val').textContent = p.missileCd > 0 ? `${p.missileCd.toFixed(1)}s` : '就绪';
    document.getElementById('ab-missile-cd').style.width = `${(p.missileCd/MISSILES[p.missile].cooldown)*100}%`;
    document.getElementById('ab-missile').className = 'ab-box' + (p.missileCd <= 0 ? ' ready' : '');

    if (isT && p.secondary && SECONDARY_WEAPONS[p.secondary]) {
      const sw = SECONDARY_WEAPONS[p.secondary];
      document.getElementById('ab-secondary-name').textContent = SHORT_LABELS[p.secondary] || sw.name;
      document.getElementById('ab-secondary-val').textContent = p.secCd > 0 ? `${p.secCd.toFixed(1)}s` : '协同';
      document.getElementById('ab-secondary-cd').style.width = `${(p.secCd/sw.cooldown)*100}%`;
      document.getElementById('ab-secondary').className = 'ab-box titan-slot' + (p.secCd <= 0 ? ' ready' : '');
    }
    if (isT && p.missile2 && MISSILES[p.missile2]) {
      const m2 = MISSILES[p.missile2];
      document.getElementById('ab-missile2-name').textContent = m2.short;
      document.getElementById('ab-missile2-val').textContent = p.missile2Cd > 0 ? `${p.missile2Cd.toFixed(1)}s` : '就绪';
      document.getElementById('ab-missile2-cd').style.width = `${(p.missile2Cd/m2.cooldown)*100}%`;
      document.getElementById('ab-missile2').className = 'ab-box titan-slot' + (p.missile2Cd <= 0 ? ' ready' : '');
    }

    const maxFlares = isT ? 4 : 3;
    document.getElementById('ab-flare-val').textContent = `${p.flareCharges}/${maxFlares}`;
    document.getElementById('ab-flare-cd').style.width = p.flareCharges < maxFlares ? `${(p.flareRegen/14)*100}%` : '0%';
    document.getElementById('ab-flare').className = 'ab-box' + (p.flareCharges > 0 ? ' ready' : '');

    document.getElementById('ab-special-name').textContent = FACTIONS[p.faction].specialName;
    document.getElementById('ab-special-val').textContent = p.specialCd > 0 ? `${p.specialCd.toFixed(1)}s` : '就绪';
    document.getElementById('ab-special-cd').style.width = `${(p.specialCd/p.specialMaxCd)*100}%`;
    document.getElementById('ab-special').className = 'ab-box' + (p.shieldTimer > 0 ? ' active' : p.specialCd <= 0 ? ' ready' : '');

    const warn = document.getElementById('hud-warning');
    const incoming = missiles.some(ms => ms.team !== p.team && !ms.decoyed && Math.hypot(ms.x-p.x, ms.z-p.z) < 420);
    if (incoming) { warn.textContent = '⚠ 导弹逼近 · 按 SPACE 释放热诱弹'; warn.classList.add('show'); }
    else if (p.empTimer > 0) { warn.textContent = '⚠ 受到 EMP 干扰 · 散热效率下降'; warn.classList.add('show'); }
    else if (Math.hypot(p.x, p.z) > ARENA_RADIUS - 140) { warn.textContent = '⚠ 接近轨道禁飞边界 · 请向中心机动'; warn.classList.add('show'); }
    else warn.classList.remove('show');
  }

  const EQUIP_ICONS = {
    railgun: '<svg viewBox="0 0 28 20" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2" y="7" width="6" height="6"/><line x1="8" y1="8.2" x2="26" y2="8.2"/><line x1="8" y1="11.8" x2="26" y2="11.8"/><line x1="13" y1="6.5" x2="13" y2="13.5" stroke="#ffb84d"/><line x1="18" y1="6.5" x2="18" y2="13.5" stroke="#ffb84d"/><line x1="23" y1="6.5" x2="23" y2="13.5" stroke="#ffb84d"/></svg>',
    autocannon: '<svg viewBox="0 0 28 20" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2" y="6" width="6" height="8"/><circle cx="5" cy="10" r="2"/><line x1="8" y1="7" x2="26" y2="7"/><line x1="8" y1="10" x2="26" y2="10"/><line x1="8" y1="13" x2="26" y2="13"/><line x1="16" y1="5.8" x2="16" y2="14.2"/><line x1="22" y1="5.8" x2="22" y2="14.2"/></svg>',
    heavy_cannon: '<svg viewBox="0 0 28 20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 7h7v6H2z"/><rect x="9" y="8" width="12" height="4"/><rect x="21" y="6" width="5" height="8" stroke="#ffb84d"/><line x1="23.5" y1="6" x2="23.5" y2="14" stroke="#ffb84d"/></svg>',
    laser: '<svg viewBox="0 0 28 20" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="6" width="10" height="8" rx="1"/><path d="M13 6l4-1v10l-4-1"/><line x1="18" y1="10" x2="27" y2="10" stroke="#4cc8ff" stroke-width="2"/><circle cx="17" cy="10" r="2" fill="#4cc8ff" stroke="none"/></svg>',
    gauss_twin: '<svg viewBox="0 0 28 20" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2" y="5" width="7" height="10"/><line x1="9" y1="7.5" x2="26" y2="7.5" stroke-width="2"/><line x1="9" y1="12.5" x2="26" y2="12.5" stroke-width="2"/><path d="M13 5.5v9M18 5.5v9M23 5.5v9" stroke="#ffbe4f"/></svg>',
    plasma_beam: '<svg viewBox="0 0 28 20" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2" y="5" width="8" height="10" rx="1"/><line x1="10" y1="7" x2="21" y2="7"/><line x1="10" y1="13" x2="21" y2="13"/><line x1="12" y1="10" x2="27" y2="10" stroke="#7dd4ff" stroke-width="2.6"/><circle cx="20" cy="10" r="2.2" fill="#c09bff" stroke="none"/></svg>',
    sec_flak: '<svg viewBox="0 0 28 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="4" y="8" width="9" height="4"/><line x1="13" y1="8.5" x2="20" y2="7"/><line x1="13" y1="11.5" x2="20" y2="13"/><circle cx="23" cy="10" r="2.5" stroke="#ffb84d" stroke-dasharray="2 2"/></svg>',
    sec_pulse: '<svg viewBox="0 0 28 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="6.5" width="9" height="7" rx="1"/><line x1="12" y1="10" x2="17" y2="10" stroke="#4fe3b5" stroke-width="2"/><line x1="19" y1="10" x2="26" y2="10" stroke="#4fe3b5" stroke-width="2"/></svg>',
    sec_rail: '<svg viewBox="0 0 28 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="7" width="7" height="6"/><line x1="10" y1="8.5" x2="25" y2="8.5"/><line x1="10" y1="11.5" x2="25" y2="11.5"/><line x1="18" y1="6.5" x2="18" y2="13.5" stroke="#7de3ff"/></svg>',
    sec_emp: '<svg viewBox="0 0 28 20" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="14" cy="10" r="3" fill="#4cc8ff" stroke="none"/><circle cx="14" cy="10" r="6" stroke="#4cc8ff" stroke-dasharray="3 2"/><path d="M4 10h3M21 10h3"/></svg>',
    hj_twin: '<svg viewBox="0 0 28 20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 6h14l6 1.5-6 1.5H4z"/><path d="M4 11h14l6 1.5-6 1.5H4z"/><path d="M4 5v10"/></svg>',
    swarm4: '<svg viewBox="0 0 28 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="4" y="4" width="14" height="12" rx="1"/><circle cx="8.5" cy="7.5" r="1.5" fill="currentColor"/><circle cx="13.5" cy="7.5" r="1.5" fill="currentColor"/><circle cx="8.5" cy="12.5" r="1.5" fill="currentColor"/><circle cx="13.5" cy="12.5" r="1.5" fill="currentColor"/><path d="M18 5l6-2M18 10h6"/></svg>',
    torpedo: '<svg viewBox="0 0 28 20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 7h14c3 0 6 1.3 6 3s-3 3-6 3H5l-2-3 2-3Z"/><line x1="15" y1="7" x2="15" y2="13" stroke="#ff9436" stroke-width="2"/><line x1="5" y1="5" x2="5" y2="15"/></svg>',
    darts2: '<svg viewBox="0 0 28 20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 7h16l7 .5-7 .5H3z"/><path d="M3 12h16l7 .5-7 .5H3z"/><path d="M6 5v4M6 11v4" stroke="#7de3ff"/></svg>',
    cruise_salvo: '<svg viewBox="0 0 28 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 5h15l6 1-6 1H3z"/><path d="M3 9.5h15l6 1-6 1H3z"/><path d="M3 14h15l6 1-6 1H3z"/><line x1="9" y1="3.5" x2="9" y2="16.5" stroke="#ffb84d"/></svg>',
    cluster_pod: '<svg viewBox="0 0 28 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="5" width="12" height="10" rx="2"/><circle cx="19" cy="6" r="2" fill="#ffb84d" stroke="none"/><circle cx="22.5" cy="10" r="2" fill="#ff9436" stroke="none"/><circle cx="19" cy="14" r="2" fill="#ffb84d" stroke="none"/></svg>',
    armor: '<svg viewBox="0 0 28 20" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M14 2 5 5.5v5c0 4.2 3.8 7 9 8 5.2-1 9-3.8 9-8v-5L14 2Z"/><path d="M14 6v9"/></svg>',
    radiator: '<svg viewBox="0 0 28 20" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="5" width="20" height="10" rx="1"/><line x1="8" y1="5" x2="8" y2="15"/><line x1="12" y1="5" x2="12" y2="15"/><line x1="16" y1="5" x2="16" y2="15"/><line x1="20" y1="5" x2="20" y2="15"/><line x1="2" y1="10" x2="26" y2="10" stroke="#ff9848"/></svg>',
    capacitor: '<svg viewBox="0 0 28 20" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="5" width="4" height="10" rx="1"/><rect x="10" y="5" width="4" height="10" rx="1"/><rect x="16" y="5" width="4" height="10" rx="1"/><path d="M22 4l-2 6h3l-2 6" stroke="#4cc8ff"/></svg>',
    ciws: '<svg viewBox="0 0 28 20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 12a5 5 0 0 1 10 0v3H9v-3Z"/><rect x="11" y="4" width="6" height="4" rx="2"/><line x1="19" y1="10" x2="26" y2="8"/><line x1="19" y1="12" x2="26" y2="10"/></svg>',
    reactor: '<svg viewBox="0 0 28 20" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="14" cy="10" r="6.5" stroke="#ffb84d"/><circle cx="14" cy="10" r="3" fill="#4cc8ff" stroke="none"/><path d="M14 2v2M14 16v2M5 10h2M21 10h2"/></svg>',
    fcs_array: '<svg viewBox="0 0 28 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="5" y="4" width="18" height="12" rx="1"/><circle cx="14" cy="10" r="3.5" stroke="#4cc8ff"/><line x1="14" y1="4" x2="14" y2="16"/><line x1="5" y1="10" x2="23" y2="10"/></svg>'
  };

  const SHORT_LABELS = {
    railgun: '轨道炮', autocannon: '速射炮', heavy_cannon: '加农炮', laser: '激光炮', gauss_twin: '高斯炮', plasma_beam: '粒子矛',
    sec_flak: '破片炮', sec_pulse: '脉冲炮', sec_rail: '副导轨', sec_emp: 'EMP炮',
    hj_twin: '反舰弹', swarm4: '蜂群', torpedo: '鱼雷', darts2: '飞镖', cruise_salvo: '巡航弹', cluster_pod: '集束弹',
    armor: '惠普尔', radiator: '散热翼', capacitor: '电容组', ciws: '近防阵', reactor: '反应堆', fcs_array: '火控阵'
  };

  const ROLE_TAGS = {
    cn: '均衡', us: '火力', ru: '堡垒', eu: '游击',
    cn_titan: '泰坦', us_titan: '泰坦', ru_titan: '泰坦', eu_titan: '泰坦'
  };
  const TIER_TAGS = {
    cn: 'V', us: 'IX', ru: 'M', eu: 'X',
    cn_titan: 'T-I', us_titan: 'T-I', ru_titan: 'T-I', eu_titan: 'T-I'
  };
  const FLAG_DECOS = {
    cn: '<svg class="f-flag-deco" viewBox="0 0 240 90" preserveAspectRatio="none"><polygon points="0,0 135,0 75,90 0,90" fill="#b8241e"/><polygon points="28,22 33,35 46,35 35,43 39,55 28,47 17,55 21,43 10,35 23,35" fill="#f5c94c"/></svg>',
    us: '<svg class="f-flag-deco" viewBox="0 0 240 90" preserveAspectRatio="none"><polygon points="0,0 110,0 60,90 0,90" fill="#184a99"/><path d="M95,12 L240,12 M85,28 L240,28 M75,44 L240,44 M65,60 L240,60 M55,76 L240,76" stroke="#b8293d" stroke-width="5"/></svg>',
    ru: '<svg class="f-flag-deco" viewBox="0 0 240 90" preserveAspectRatio="none"><polygon points="0,0 120,0 70,90 0,90" fill="#4f5e42"/><path d="M115,0 L165,0 L105,90 L55,90 Z" fill="#9c3d12"/><polygon points="48,26 52,37 64,37 54,44 58,55 48,48 38,55 42,44 32,37 44,37" fill="#d9943d"/></svg>',
    eu: '<svg class="f-flag-deco" viewBox="0 0 240 90" preserveAspectRatio="none"><polygon points="0,0 135,0 80,90 0,90" fill="#0d4a8a"/><circle cx="48" cy="45" r="24" fill="none" stroke="#f0c850" stroke-width="2" stroke-dasharray="3 9.5"/></svg>'
  };
  const ORBIT_SHORT = { leo: '晨昏', polar: '极光', lunar: '月球' };
  const MODE_LABELS = { '1v1': '1V1', '2v2': '2V2', '3v3': '3V3', 'ffa': '混战' };

  const STATION_THUMBS = {};
  function generateStationThumbs() {
    const tw = 320, th = 132;
    const fbo = gl.createFramebuffer();
    const tex = gl.createTexture();
    const rb = gl.createRenderbuffer();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, tw, th, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.bindRenderbuffer(gl.RENDERBUFFER, rb);
    gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, tw, th);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, rb);

    const tmpC = document.createElement('canvas');
    tmpC.width = tw; tmpC.height = th;
    const tctx = tmpC.getContext('2d');
    const pixels = new Uint8Array(tw * th * 4);
    const imgData = tctx.createImageData(tw, th);
    const eye = [92, 48, 98], target = [0, 0, 0];
    const pm = m4.create(), vm = m4.create(), vp = m4.create();
    m4.perspective(pm, 0.56, tw / th, 4.0, 2000.0);
    m4.lookAt(vm, eye, target, [0, 1, 0]);
    m4.mul(vp, pm, vm);

    gl.viewport(0, 0, tw, th);
    gl.enable(gl.DEPTH_TEST);
    gl.depthMask(true);
    gl.disable(gl.BLEND);
    gl.enable(gl.CULL_FACE);
    gl.cullFace(gl.BACK);
    gl.useProgram(progPBR);
    bindPBRTextures();
    gl.uniformMatrix4fv(locPBR.uVP, false, vp);
    gl.uniform3fv(locPBR.uCamPos, eye);
    gl.uniform3fv(locPBR.uSunDir, [0.68, 0.45, -0.58]);
    gl.uniform3fv(locPBR.uEarthBounce, [0.22, 0.42, 0.72]);

    for (const f of Object.values(FACTIONS)) {
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      const mock = {
        id: 200, faction: f.id, x: 0, z: 0, y3d: 0,
        angle: 0.35, aimAngle: 0.35, secAimAngle: 0.35, pitch: 0.04, roll: -0.05,
        hp: 100, maxHp: 100, heat: 0, heatCap: 100,
        primary: f.defaultPrimary, secondary: f.defaultSecondary,
        missile: f.defaultMissile, missile2: f.defaultMissile2,
        util: f.defaultUtil, util2: f.defaultUtil2, recoil: 0, venting: false
      };
      renderStation3D(mock, f.isTitan ? 0.42 : 1.0, 0.2);
      gl.readPixels(0, 0, tw, th, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
      // Flip vertically from GL bottom-left to Canvas top-left
      for (let y = 0; y < th; y++) {
        const srcRow = (th - 1 - y) * tw * 4;
        const dstRow = y * tw * 4;
        imgData.data.set(pixels.subarray(srcRow, srcRow + tw * 4), dstRow);
      }
      tctx.putImageData(imgData, 0, 0);
      STATION_THUMBS[f.id] = tmpC.toDataURL('image/png');
    }

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.deleteFramebuffer(fbo);
    gl.deleteTexture(tex);
    gl.deleteRenderbuffer(rb);
    resizeAll();
  }

  function renderHangarUI() {
    const fGrid = document.getElementById('faction-grid');
    const visibleFactions = Object.values(FACTIONS).filter(f =>
      config.classFilter === 'all' ? true : config.classFilter === 'titan' ? !!f.isTitan : !f.isTitan
    );
    fGrid.innerHTML = visibleFactions.map(f => `
      <button class="faction-btn ${f.isTitan ? 'is-titan' : ''} ${config.faction===f.id?'active':''}" data-faction="${f.id}" data-nation="${f.nation || f.id}" style="--f-color:${f.color}" type="button">
        ${FLAG_DECOS[f.nation || f.id] || ''}
        ${STATION_THUMBS[f.id] ? `<img class="f-thumb" src="${STATION_THUMBS[f.id]}" alt="${f.shipTitle}" />` : ''}
        <div class="f-card-top">
          <span class="f-tier"><i></i>${f.code}·${TIER_TAGS[f.id]}</span>
          <span class="f-role-tag">${ROLE_TAGS[f.id]}</span>
        </div>
        <div class="f-card-bot">
          <span class="f-name">${f.shipTitle.split(' ')[0]}</span>
          <span class="f-code-mini">${f.hullCode}</span>
        </div>
      </button>`).join('');
    fGrid.querySelectorAll('.faction-btn').forEach(btn => btn.addEventListener('click', () => {
      Sound.unlock();
      const prevTitan = !!FACTIONS[config.faction]?.isTitan;
      config.faction = btn.dataset.faction;
      const f = FACTIONS[config.faction];
      config.primary = f.defaultPrimary;
      config.missile = f.defaultMissile;
      config.util = f.defaultUtil;
      if (f.isTitan) {
        config.secondary = f.defaultSecondary || 'sec_pulse';
        config.missile2 = f.defaultMissile2 || f.defaultMissile;
        config.util2 = f.defaultUtil2 || 'reactor';
      }
      if (prevTitan !== !!f.isTitan) setHangarView(hangarView);
      renderHangarUI();
    }));

    const f = FACTIONS[config.faction];
    const isT = !!f.isTitan;
    const u1 = UTILITIES[config.util] || UTILITIES.radiator;
    const u2 = isT ? (UTILITIES[config.util2 || f.defaultUtil2] || UTILITIES.reactor) : null;
    const hpM = u1.hpMult * (u2 ? u2.hpMult : 1);
    const spM = u1.speedMult * (u2 ? u2.speedMult : 1);
    const coM = u1.coolMult * (u2 ? u2.coolMult : 1);
    const hcM = u1.heatCapMult * (u2 ? u2.heatCapMult : 1);

    document.getElementById('hull-code').textContent = f.hullCode;
    document.getElementById('showcase-agency').textContent = f.agency;
    document.getElementById('showcase-name').textContent = f.shipTitle;
    document.getElementById('special-desc').innerHTML = f.specialDesc;

    document.getElementById('equip-strip').classList.toggle('titan-mode', isT);
    document.getElementById('eq-row-2').classList.toggle('hidden', !isT);
    document.getElementById('missile-slot-lbl').textContent = isT ? '外挂1 [右键/E]' : '外挂 [右键/E]';
    document.getElementById('util-slot-lbl').textContent = isT ? '模块1 [被动]' : '模块 [被动]';

    document.getElementById('stats-container').innerHTML = [
      { label: '结构', val: clamp(Math.round(f.stats.hull*hpM),30,100), col: f.color },
      { label: '火力', val: f.stats.fire, col: '#e8b35a' },
      { label: '机动', val: clamp(Math.round(f.stats.mob*spM),24,100), col: '#69c2e8' },
      { label: '散热', val: clamp(Math.round(f.stats.therm*(coM*0.65+hcM*0.35)),30,100), col: '#5ad19a' }
    ].map(st => `<div class="stat-row"><span class="stat-name">${st.label}</span><div class="stat-track"><div class="stat-fill" style="width:${st.val}%;background:${st.col}"></div></div><span class="stat-val">${st.val}</span></div>`).join('');

    const bindOpt = (elId, list, key, attr) => {
      const el = document.getElementById(elId);
      if (!el) return;
      el.innerHTML = Object.values(list).map(item => `
        <button class="wot-eq-btn ${config[key]===item.id?'active':''}" ${attr}="${item.id}" type="button" title="${item.name} · ${item.desc}">
          ${item.count ? `<span class="eq-cnt">×${item.count}</span>` : ''}
          ${EQUIP_ICONS[item.id] || ''}
          <span class="eq-name">${SHORT_LABELS[item.id] || item.name}</span>
        </button>`).join('');
      el.querySelectorAll('.wot-eq-btn').forEach(b => b.addEventListener('click', () => {
        Sound.unlock(); config[key] = b.getAttribute(attr); renderHangarUI();
      }));
    };
    bindOpt('primary-grid', PRIMARY_WEAPONS, 'primary', 'data-primary');
    bindOpt('missile-grid', MISSILES, 'missile', 'data-missile');
    bindOpt('util-grid', UTILITIES, 'util', 'data-util');
    bindOpt('secondary-grid', SECONDARY_WEAPONS, 'secondary', 'data-secondary');
    bindOpt('missile2-grid', MISSILES, 'missile2', 'data-missile2');
    bindOpt('util2-grid', UTILITIES, 'util2', 'data-util2');

    document.getElementById('hangar-orbit-tag').textContent = ORBITS[config.orbit].label;
    document.getElementById('top-mode-txt').textContent = MODE_LABELS[config.mode] || config.mode;
    document.getElementById('mode-code-tag').textContent = MODE_LABELS[config.mode] || config.mode;
    document.getElementById('top-orbit-txt').textContent = ORBIT_SHORT[config.orbit] || '晨昏';
    document.getElementById('orbit-alt-tag').textContent = ORBITS[config.orbit].label.split('·')[1].trim();
    document.getElementById('enemy-pick-group').style.display = config.mode === 'ffa' ? 'none' : 'block';
    document.getElementById('res-kills').textContent = stats.kills;
    document.getElementById('res-dmg').textContent = Math.round(stats.damage);
    document.getElementById('res-int').textContent = stats.intercepts;
  }

  document.querySelectorAll('#class-tabs .wot-cls-btn').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('#class-tabs .wot-cls-btn').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    config.classFilter = b.dataset.cls;
    renderHangarUI();
  }));
  document.querySelectorAll('#mode-row .seg-btn').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('#mode-row .seg-btn').forEach(x => x.classList.remove('active'));
    b.classList.add('active'); config.mode = b.dataset.mode; renderHangarUI();
  }));
  document.querySelectorAll('#orbit-row .seg-btn').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('#orbit-row .seg-btn').forEach(x => x.classList.remove('active'));
    b.classList.add('active'); config.orbit = b.dataset.orbit; renderHangarUI();
  }));
  document.querySelectorAll('#enemy-row .seg-btn').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('#enemy-row .seg-btn').forEach(x => x.classList.remove('active'));
    b.classList.add('active'); config.enemyFaction = b.dataset.enemy;
  }));
  document.querySelectorAll('#enemy-tier-row .seg-btn').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('#enemy-tier-row .seg-btn').forEach(x => x.classList.remove('active'));
    b.classList.add('active'); config.enemyTier = b.dataset.etier;
  }));

  // Top bar quick-cycle pills matching WoT Blitz flank buttons
  document.getElementById('top-mode-pill').addEventListener('click', () => {
    const order = ['1v1', '2v2', '3v3', 'ffa'];
    config.mode = order[(order.indexOf(config.mode) + 1) % order.length];
    document.querySelectorAll('#mode-row .seg-btn').forEach(x => x.classList.toggle('active', x.dataset.mode === config.mode));
    renderHangarUI();
  });
  document.getElementById('top-orbit-pill').addEventListener('click', () => {
    const order = ['leo', 'polar', 'lunar'];
    config.orbit = order[(order.indexOf(config.orbit) + 1) % order.length];
    document.querySelectorAll('#orbit-row .seg-btn').forEach(x => x.classList.toggle('active', x.dataset.orbit === config.orbit));
    renderHangarUI();
  });

  // Left vertical rail & carousel filter toggles
  const toggleLeftStats = () => {
    const el = document.getElementById('float-left');
    const col = el.classList.toggle('collapsed');
    document.getElementById('rail-stats-btn').classList.toggle('active', !col);
  };
  const toggleRightScenario = () => {
    const el = document.getElementById('float-right');
    const col = el.classList.toggle('collapsed');
    document.getElementById('rail-scenario-btn').classList.toggle('active', !col);
    document.getElementById('carousel-filter-btn').classList.toggle('active', !col);
  };
  document.getElementById('rail-stats-btn').addEventListener('click', toggleLeftStats);
  document.getElementById('rail-scenario-btn').addEventListener('click', toggleRightScenario);
  document.getElementById('carousel-filter-btn').addEventListener('click', toggleRightScenario);
  document.getElementById('rail-help-btn').addEventListener('click', () => {
    const hp = document.getElementById('help-popover');
    const hidden = hp.classList.toggle('hidden');
    document.getElementById('rail-help-btn').classList.toggle('active', !hidden);
  });
  document.getElementById('rail-view-btn').addEventListener('click', () => {
    setHangarView(hangarView === 'weapon' ? 'ship' : 'weapon');
  });
  document.getElementById('rail-reset-btn').addEventListener('click', () => setHangarView('ship'));

  document.getElementById('launch-btn').addEventListener('click', startBattle);
  document.getElementById('hud-pause-btn').addEventListener('click', togglePause);
  document.getElementById('hud-cam-btn').addEventListener('click', toggleCamMode);
  document.getElementById('hud-hangar-btn').addEventListener('click', returnToHangar);
  document.getElementById('resume-btn').addEventListener('click', togglePause);
  document.getElementById('pause-restart-btn').addEventListener('click', startBattle);
  document.getElementById('pause-hangar-btn').addEventListener('click', returnToHangar);
  document.getElementById('rematch-btn').addEventListener('click', startBattle);
  document.getElementById('result-hangar-btn').addEventListener('click', returnToHangar);

  function toggleMute() {
    const m = Sound.setMuted(!Sound.isMuted());
    const mb = document.getElementById('hangar-mute-btn');
    mb.classList.toggle('muted', m);
    mb.innerHTML = m
      ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M11 5 6 9H2v6h4l5 4V5Z"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>'
      : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>';
    document.getElementById('hud-mute-btn').textContent = m ? '静音' : '音效';
  }
  document.getElementById('hangar-mute-btn').addEventListener('click', toggleMute);
  document.getElementById('hud-mute-btn').addEventListener('click', toggleMute);

  function setHangarView(view) {
    hangarView = view;
    const isT = !!FACTIONS[config.faction]?.isTitan;
    document.getElementById('view-ship-btn').classList.toggle('active', view === 'ship');
    document.getElementById('view-weapon-btn').classList.toggle('active', view === 'weapon');
    document.getElementById('rail-view-btn').classList.toggle('active', view === 'weapon');
    if (view === 'weapon') {
      hangarCamGoal = { target: [isT ? 14 : 10, isT ? 7.0 : 1.8, isT ? 0 : 1.8], yaw: 0.90, pitch: isT ? 0.34 : 0.30, dist: isT ? 168 : 92 };
    } else {
      hangarCamGoal = { target: [0, isT ? -28 : -14, 0], yaw: 0.72, pitch: isT ? 0.44 : 0.36, dist: isT ? 375 : 178 };
    }
  }
  document.getElementById('view-ship-btn').addEventListener('click', () => setHangarView('ship'));
  document.getElementById('view-weapon-btn').addEventListener('click', () => setHangarView('weapon'));

  // Hangar 360° orbit drag & zoom + combat input
  glCanvas.addEventListener('mousedown', e => {
    Sound.unlock();
    if (state === 'hangar') {
      hangarDrag = true; lastDragX = e.clientX; lastDragY = e.clientY;
      hangarCamGoal.yaw = null; hangarCamGoal.pitch = null; hangarCamGoal.dist = null;
      glCanvas.classList.add('dragging');
    } else if (state === 'playing') {
      if (e.button === 0) mouse.down = true;
      if (e.button === 2) mouse.rdown = true;
    }
  });
  window.addEventListener('mousemove', e => {
    const r = glCanvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    if (hangarDrag && state === 'hangar') {
      hangarYaw -= (e.clientX - lastDragX) * 0.008;
      hangarPitch = clamp(hangarPitch + (e.clientY - lastDragY) * 0.006, -0.35, 1.35);
      lastDragX = e.clientX; lastDragY = e.clientY;
    }
  });
  window.addEventListener('mouseup', e => {
    hangarDrag = false; glCanvas.classList.remove('dragging');
    if (e.button === 0) mouse.down = false;
    if (e.button === 2) mouse.rdown = false;
  });
  glCanvas.addEventListener('wheel', e => {
    if (state === 'hangar') {
      e.preventDefault();
      hangarCamGoal.dist = null; hangarCamGoal.yaw = null; hangarCamGoal.pitch = null;
      hangarDist = clamp(hangarDist + e.deltaY * 0.16, 48, 580);
    }
  }, { passive: false });
  glCanvas.addEventListener('contextmenu', e => e.preventDefault());

  window.addEventListener('keydown', e => {
    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
    keys.add(e.code);
    if (state === 'playing') {
      const p = ships.find(s => s.isPlayer && s.alive);
      if (e.code === 'Space' && p) popFlareAndVent(p);
      if (e.code === 'KeyQ' && p) triggerSpecial(p);
      if (e.code === 'KeyF' && p && p.isTitan) fireSecondary(p, true);
      if (e.code === 'KeyG' && p && p.isTitan) fireMissiles(p, 2);
      if (e.code === 'KeyZ' && p) p.driftMode = !p.driftMode;
      if (e.code === 'KeyV') toggleCamMode();
    }
    if ((e.code === 'KeyP' || e.code === 'Escape') && (state === 'playing' || state === 'paused')) togglePause();
  });
  window.addEventListener('keyup', e => keys.delete(e.code));

  /* ================================================================
   * 12. MAIN LOOP
   * ================================================================ */
  let lastTs = performance.now();
  function frame(ts) {
    const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
    lastTs = ts;
    updateSim(dt);
    renderScene3D(dt);
    renderHUD2D();
    requestAnimationFrame(frame);
  }

  try { generateStationThumbs(); } catch (err) { console.warn('thumb err', err); }
  renderHangarUI();
  requestAnimationFrame(frame);
})();
