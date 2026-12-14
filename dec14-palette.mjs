export const luminousEdition={
 heading:'Luminous pinks held together by a deep purple family',
 intro:'Pale Glow and Lively Pink give the light end a warm, expressive character. Clear Violet connects them to a much deeper violet and midnight indigo.',
 title:'A compact music-player card',
 caption:'Midnight Indigo frames the card and Pale Glow carries its wording. Deep Violet holds the cover graphic, Clear Violet forms the disc and Lively Pink makes its curved segment. The variation exchanges the pink and deeper-violet areas while keeping the outer frame and wording fixed.',
 art:({s,b,t,k})=>`<div class="pe-luminous-player">${s(4,`<div class="pe-luminous-cover" style="background:var(--p3)"><div class="pe-luminous-disc" style="background:var(--p2)">${b(1,'position:absolute;inset:0 48% 0 0;border-radius:100px 0 0 100px')}${b(0,'width:36px;height:36px;border-radius:50%;position:relative;z-index:1')}</div></div><div class="pe-luminous-copy">${k('A STUDIO SOUND COLLECTION')}${t('Quiet hours.','font:600 27px/1.2 Georgia,serif')}<div class="pe-luminous-controls" aria-hidden="true"><i style="background:var(--p0);width:30px;height:3px"></i><i class="pe-luminous-play" style="border-left-color:var(--p0)"></i><i style="background:var(--p0);width:30px;height:3px"></i></div></div>`,'padding:13px')}</div>`
};
export const luminousDepth={
 lead:'This palette combines almost-white pink with a much darker blue-purple foundation. The contrast gives the pinks a glowing impression without requiring every surface to be pale. The player-card study below explores that light–dark relationship with one concentrated graphic.',
 heading:'The pinks are lighter, but the purples are not all alike',
 colour:'Pale Glow is a very light pink-purple. Lively Pink is stronger and redder, while Clear Violet moves toward a cooler, more definite purple. Deep Violet is darker than all three without becoming neutral. Midnight Indigo is darker again and has a bluer cast. Those changes give the five colours a sequence of both colour and lightness, rather than a set of interchangeable purple accents.',
 reasonHeading:'Why the artwork is purple and the words stay pale',
 reason:[
 'The dark indigo frame lets the pale title remain visible below the artwork. The cover itself uses Deep Violet, with a broad Clear Violet disc rather than tiny purple details. Pink occupies a simple curved segment on that disc. Its shape makes the warmer member easy to find while the surrounding purple still establishes the overall identity.',
 'The pale centre mark connects the artwork to the pale title and control symbols. It does not introduce a separate white. In the variation, pink becomes the cover surface and the deeper violet becomes the curved segment. The lighter, warmer area grows, but the title’s background and colour remain fixed. This isolates the cover’s change of mood from the practical job of reading the player information.'
 ]
};
export const luminousComparison={original:'Deep violet cover',variation:'Pink cover',swap:[3,1],note:'Deep Violet and Lively Pink exchange their positions in the artwork. The cover becomes lighter and warmer, and the curved segment becomes deeper purple. Midnight Indigo, Clear Violet and Pale Glow keep their places, including the title’s reading pair.'};
