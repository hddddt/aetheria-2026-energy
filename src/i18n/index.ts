import type { DomainKey, ImpulseKey, AxisKey, BoundaryKey, ShiftKey, SavorKey } from '../types';

export const DOMAIN_LABELS: Record<DomainKey, { zh: string; en: string; emoji: string }> = {
  work:         { zh: '工作', en: 'Work',         emoji: '💼' },
  relationship: { zh: '关系', en: 'Relationship',  emoji: '💕' },
  self:         { zh: '自我', en: 'Self',          emoji: '🧘' },
  decision:     { zh: '决策', en: 'Decision',      emoji: '🤔' },
  body:         { zh: '身体', en: 'Body',          emoji: '🏃' },
  other:        { zh: '其他', en: 'Other',         emoji: '⚪' },
};

export const DOMAIN_ECHO: Record<DomainKey | 'multi' | 'none', { zh: string; en: string }> = {
  work:         { zh: '工作里发生了一些事。',              en: 'Something happened at work.' },
  relationship: { zh: '在一段关系里，你感受到了什么。',    en: 'Something came up in a relationship.' },
  self:         { zh: '你对自己有了一些感受。',            en: 'You noticed something about yourself.' },
  decision:     { zh: '你面对了一个需要决定的情况。',      en: 'You\'re facing a decision.' },
  body:         { zh: '你的身体发出了一些信号。',          en: 'Your body said something.' },
  other:        { zh: '你刚刚经历了一些事。',              en: 'Something just happened.' },
  multi:        { zh: '事情横跨了好几个地方。',            en: 'This touched more than one part of your life.' },
  none:         { zh: '你刚刚经历了一些事。',              en: 'Something just happened.' },
};

export const IMPULSE_LABELS: Record<ImpulseKey, { zh: string; en: string }> = {
  ruminate: { zh: '想多想一会儿',     en: 'Stay with the thought' },
  withdraw: { zh: '想先退开一点',     en: 'Step back a little' },
  explain:  { zh: '想把它说清楚',     en: 'Try to explain it' },
  push:     { zh: '想往前推进',       en: 'Push forward' },
  contact:  { zh: '想有人回应',       en: 'Reach out to someone' },
  escape:   { zh: '想先关掉这一切',   en: 'Turn away from it' },
  savor:    { zh: '想停在这一刻',     en: 'Stay in this moment' },
  none:     { zh: '都不太像 / 说不上来', en: 'None of these / Hard to tell yet' },
};

export const AXIS_LABELS: Record<AxisKey, { zh: string; en: string }> = {
  validity:  { zh: '我更在意自己是不是站得住',        en: 'Whether I feel valid' },
  alignment: { zh: '我更在意我们是不是对得上',        en: 'Whether we\'re aligned' },
  safety:    { zh: '我更在意这里让我放不放得下',      en: 'Whether this feels safe' },
  control:   { zh: '我更在意事情是不是还在我手里',    en: 'Whether I still have control' },
  delivery:  { zh: '我更在意我能不能把它带到位',      en: 'Whether I can carry it through' },
  fairness:  { zh: '我更在意这件事是不是被对待得合适', en: 'Whether this is being handled fairly' },
  none:      { zh: '都不太像 / 说不上来',              en: 'None of these / Hard to tell yet' },
};

export const BOUNDARY_LABELS: Record<BoundaryKey, { zh: string; en: string }> = {
  dismissed:       { zh: '我的话没有被接住',              en: 'What I said didn\'t land' },
  misunderstood:   { zh: '好像没对上我真正想说的',        en: 'What I meant didn\'t quite come through' },
  ignored:         { zh: '我说了，但没被放进去',          en: 'I said it, but it didn\'t get taken in' },
  judged:          { zh: '我被放进了某种判断里',          en: 'I got placed inside a judgment' },
  out_of_control:  { zh: '事情开始偏离我能把握的范围',    en: 'Things started moving beyond my control' },
  uncertain:       { zh: '接下来变得不太确定',            en: 'What came next felt unclear' },
  unfair:          { zh: '这件事有点失衡',                en: 'Something about this felt off-balance' },
  boundary_crossed:{ zh: '有东西越过了我的线',            en: 'Something crossed my line' },
  promise_broken:  { zh: '原本的预期没有发生',            en: 'What I expected didn\'t happen' },
  time_pressure:   { zh: '节奏开始让我有点跟不上',        en: 'The pace started outrunning me' },
};

export const SHIFT_LABELS: Record<ShiftKey, { zh: string; en: string }> = {
  calmer:      { zh: '我更稳了一点',      en: 'I feel steadier' },
  boundaries:  { zh: '我更有边界了',      en: 'I have clearer boundaries' },
  less_care:   { zh: '我放松了一些在意',  en: 'I\'m holding it more lightly' },
  expressive:  { zh: '我更能说出来了',    en: 'I can say it more clearly' },
  distance:    { zh: '我能拉开一点距离',  en: 'I can step back a little more' },
  observing:   { zh: '我在看，还没动',    en: 'I\'m watching it without moving yet' },
};

export const SAVOR_LABELS: Record<SavorKey, { zh: string; en: string }> = {
  uncertain:    { zh: '我不确定它能不能持续', en: 'I wasn\'t sure it would last' },
  dismissed:    { zh: '有一点被带走了',       en: 'Something pulled it away a little' },
  time_pressure:{ zh: '时间有点太快',         en: 'Time moved too quickly' },
};

export const UI_TEXT = {
  // Tab bar
  tab_now:      { zh: '此刻', en: 'Now' },
  tab_traces:   { zh: '轨迹', en: 'Traces' },
  tab_patterns: { zh: '线索', en: 'Patterns' },
  tab_try:      { zh: '尝试', en: 'Try' },

  // S01
  s01_placeholder:   { zh: '先写下刚刚那一下，也可以直接说出来…', en: 'Write what just happened, or just say it out loud…' },
  s01_hint:          { zh: '不需要一下说清楚，先放进来就好', en: 'It doesn\'t need to be clear yet. Just put it here first.' },
  s01_submit:        { zh: '记下来', en: 'Capture' },
  s01_speak:         { zh: '说一段', en: 'Speak' },
  s01_stop:          { zh: '结束', en: 'Stop' },
  s01_transcribing:  { zh: '正在整理语音…', en: 'Turning your voice into text…' },
  s01_char_limit:    { zh: '已保留前 1000 字', en: 'Kept the first 1000 characters' },

  // S02
  s02_assist:        { zh: '帮我说得更准一点', en: 'Help me be more precise' },
  s02_btn:           { zh: '说说当时的感受 →', en: 'Tell me how it felt →' },
  s02_save:          { zh: '先保存，稍后继续', en: 'Save for now' },

  // S03
  s03_assist:        { zh: '先不用解释，对一下感觉', en: 'No need to explain yet — just check what feels closest' },
  s03_q:             { zh: '这件事刚发生时，你更像先到了哪里？', en: 'When this happened, where did you go first?' },
  s03_placeholder:   { zh: '也可以用自己的话补充一句…', en: 'Add your own words if you want…' },
  s03_none:          { zh: '都不太像 / 说不上来', en: 'None of these / Hard to tell yet' },
  s03_continue:      { zh: '继续 →', en: 'Continue →' },

  // S04
  s04_assist:        { zh: '往里一点看', en: 'A little further in' },
  s04_q:             { zh: '这件事对你来说，更靠近哪一层？', en: 'Which layer does this feel closest to?' },
  s04_placeholder:   { zh: '也可以用自己的话补充一句…', en: 'Add your own words if you want…' },
  s04_none:          { zh: '都不太像 / 说不上来', en: 'None of these / Hard to tell yet' },
  s04_skip:          { zh: '跳过', en: 'Skip' },
  s04_continue:      { zh: '继续 →', en: 'Continue →' },

  // S05
  s05_assist:        { zh: '再往前一点点', en: 'One small step further' },
  s05_q_boundary:    { zh: '这里面最明显的是哪一部分？', en: 'Which part stands out the most here?' },
  s05_q_shift:       { zh: '现在最不一样的是哪一部分？', en: 'What feels most different now?' },
  s05_q_savor:       { zh: '有没有什么让这一刻变浅了一点？', en: 'Did anything make this moment fade a little?' },
  s05_placeholder:   { zh: '也可以用自己的话补充一句…', en: 'Add your own words if you want…' },
  s05_none:          { zh: '都不太像 / 说不上来', en: 'None of these / Hard to tell yet' },
  s05_savor_good:    { zh: '没有，就是很好', en: 'No, it just felt good' },
  s05_skip:          { zh: '跳过', en: 'Skip' },
  s05_continue:      { zh: '继续 →', en: 'Continue →' },

  // S06
  s06_header:        { zh: '你刚刚理清了一件事', en: 'You just made sense of something' },
  s06_part1_title:   { zh: '你的输入整理', en: 'Your Input, Organized' },
  s06_part2_title:   { zh: '这件事的理解', en: 'Understanding This' },
  s06_mechanism_label:{ zh: '发生了什么', en: 'What happened' },
  s06_directions_label:{ zh: '可能的两个方向', en: 'Two possible directions' },
  s06_event:         { zh: '这次发生的是：', en: 'What happened:' },
  s06_first_reaction:{ zh: '你当时更像是：', en: 'Your first move was:' },
  s06_stuck:         { zh: '这件事里更卡住你的可能是：', en: 'What might have caught you:' },
  s06_insight_notice:{ zh: '这件事里，可能更值得注意的是', en: 'What might be worth noticing here' },
  s06_expand:        { zh: '展开', en: 'Expand' },
  s06_collapse:      { zh: '收起', en: 'Collapse' },
  s06_accurate_q:    { zh: '这个理解对你来说准确吗？', en: 'Does this feel accurate to you?' },
  s06_accurate_yes:  { zh: '基本准确', en: 'Mostly accurate' },
  s06_accurate_no:   { zh: '不太对', en: 'Not quite' },
  s06_adjust_q:      { zh: '哪里不太对？', en: 'What\'s off?' },
  s06_regen:         { zh: '重新生成', en: 'Regenerate' },
  s06_save:          { zh: '保存这张卡片', en: 'Save this card' },
  s06_loading_hint:  { zh: '正在理解…', en: 'Understanding…' },

  // S07
  s07_guide_zh: '刚刚这一刻，和你之前的一些时刻有点像。你想看一下，它们之间是不是有一条你也能认出来的线吗？',
  s07_guide_en: 'This moment feels a little like some earlier ones. Would you like to see whether there\'s a line here that also feels true to you?',
  s07_common:    { zh: '这些时刻之间，可能有一种共性：', en: 'These moments might share something:' },
  s07_none:      { zh: '都不太对', en: 'None of these feel right' },
  s07_later:     { zh: '以后再说', en: 'Maybe later' },

  // S08
  s08_title:     { zh: '你的轨迹', en: 'Your Map' },
  s08_subtitle:  { zh: '你正在慢慢看见自己的模式', en: 'You\'re slowly seeing your own patterns more clearly' },
  s08_empty_zh:  '你的轨迹还在积累中。等一些时刻之间开始真正有关，这里会慢慢出现连接。',
  s08_empty_en:  'Your map is still forming. When some moments genuinely connect, lines will slowly begin to appear here.',

  // S09
  s09_title:     { zh: '一个被看见的模式', en: 'A Pattern Seen' },
  s09_experiment:{ zh: '发起一个尝试', en: 'Start an experiment' },
  s09_rename:    { zh: '给这条线改个名字', en: 'Rename this pattern' },
  s09_pause:     { zh: '先不处理这条线', en: 'Pause this pattern' },
  s09_paused:    { zh: '这条线目前已暂停提示', en: 'This pattern is currently paused' },

  // S10
  s10_title:     { zh: '轨迹', en: 'Traces' },
  s10_empty_zh:  '还没有记录。回到"此刻"，写下第一句。',
  s10_empty_en:  'No records yet. Go to Now and write your first one.',
  s10_view_time: { zh: '时间', en: 'Time' },
  s10_view_tag:  { zh: '标签', en: 'Tags' },
  s10_view_fav:  { zh: '收藏夹', en: 'Favorites' },

  // S11
  s11_title:     { zh: '尝试', en: 'Try' },
  s11_usually:   { zh: '你通常会', en: 'You usually' },
  s11_try:       { zh: '这次可以试试', en: 'This time, try' },
  s11_empty_zh:  '当你想基于某条线做一次不同的尝试时，这里会出现。',
  s11_empty_en:  'When you want to try something different based on a pattern, it will appear here.',

  // S12
  s12_top_notice_zh: '你正在修改这条记录。调整可能会影响线索识别。',
  s12_top_notice_en: 'You\'re editing this record. Changes may affect pattern detection.',
  s12_axis_notice_zh: '修改这项可能会影响线索的归属。',
  s12_axis_notice_en: 'Changing this may affect which pattern this record belongs to.',

  // S13 Modals
  exit_title:    { zh: '要保存这条记录吗？', en: 'Save this record?' },
  exit_save:     { zh: '保存', en: 'Save' },
  exit_discard:  { zh: '放弃', en: 'Discard' },
  exit_keep:     { zh: '继续编辑', en: 'Keep editing' },
  banner_msg:    { zh: '你有一条未完成的记录', en: 'You have an unfinished record' },
  banner_cont:   { zh: '继续完成', en: 'Continue' },
  banner_discard:{ zh: '放弃', en: 'Discard' },
  exp_modal_title:  { zh: '想试一次不同的做法吗？', en: 'Want to try something different?' },
  exp_modal_accept: { zh: '接受这个挑战', en: 'Take this on' },
  exp_modal_reject: { zh: '暂时不用', en: 'Not now' },

  // Progress dots
  done:    '●',
  skipped: '◐',
  pending: '○',

  // Projection texts
  projection_texts_zh: [
    '你刚刚把一件事说清楚了一点',
    '这次记录让你的轨迹更清晰了一些',
    '你刚刚把一个模糊的反应变成了一张可回看的卡片',
  ],
  projection_texts_en: [
    'You just made something a little clearer',
    'This record made your map a little more visible',
    'You just turned a fuzzy reaction into something you can look back on',
  ],
};
