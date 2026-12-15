export const buoyantEdition={
 heading:'Warm gold and coral with a firmer crimson foundation',
 intro:'Soft Blush lightens the warm family, while Warm Gold and Clear Coral provide its buoyant colour. Two unequal crimsons give the same set a stronger, deeper side.',
 title:'A colour-block announcement card',
 caption:'Warm Gold fills the main message panel, with Dark Crimson wording and an exposed dark edge. Focused Crimson makes a narrow side panel, Clear Coral marks the corner and Soft Blush opens the footer. The variation exchanges the gold and crimson panels while keeping the message and geometry fixed.',
 art:({s,b,t,k})=>`<div class="pe-buoyant-card"><div class="pe-buoyant-panels">${s(1,`${k('IDEAS FOR EVERYDAY')}${t('Make room<br>for good<br>things.','font:750 32px/1.08 Arial,sans-serif;letter-spacing:-1px')}${b(2,'position:absolute;right:0;top:0;width:58px;height:58px;clip-path:polygon(100% 0,100% 100%,0 0)')}`,'padding:36px 20px 28px;position:relative;border-left:8px solid var(--p4)')}${s(3,`${k('A FRESH START')}`,'padding:24px 9px;display:flex;align-items:flex-end;writing-mode:vertical-rl')}</div>${s(0,`${k('SMALL CHANGES · BRIGHT IDEAS')}${b(4,'height:4px;width:52px;margin-top:13px')}`,'padding:18px 22px')}</div>`
};
export const buoyantDepth={
 lead:'This is a warm palette with more range than a collection of pale peach colours. Light blush, sunny gold and coral meet a clear crimson and a substantially darker red. The announcement-card study shows how those differences can support both an open, bright version and a more concentrated red version.',
 heading:'A warm family with three distinct levels of emphasis',
 colour:'Soft Blush is close to white with a pink cast. Warm Gold is lighter and yellower than Clear Coral, while coral introduces a redder warmth without becoming as concentrated as Focused Crimson. Dark Crimson is darker again and provides a strong partner for the pale and golden surfaces. The two reds are therefore not interchangeable: one is a noticeable coloured field, the other can provide a much firmer reading edge.',
 reasonHeading:'Why the main message begins on gold',
 reason:[
 'Gold receives the largest panel, so the original feels open and lively before the reader reaches the smaller details. Dark Crimson carries the short message and left edge. The narrower crimson panel remains visibly different from that dark wording, while the coral corner introduces another warm step without dividing the message into several competing accents.',
 'Blush forms a light footer rather than a second gold panel. In the variation, Focused Crimson takes the main panel and gold becomes the narrow strip. The main wording changes to a readable pale colour from the same set. Its message and position do not change, so the warmer, more concentrated impression can be traced to the large red area rather than new copy or a new palette.'
 ]
};
export const buoyantComparison={original:'Gold message panel',variation:'Crimson message panel',swap:[1,3],note:'Warm Gold and Focused Crimson exchange panels. Crimson now occupies the broad message area and gold the narrow strip. The wording uses a suitable light or dark palette colour on its new background; blush, coral and the dark-red edge retain their places.'};
