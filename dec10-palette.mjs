export const joyfulEdition={
heading:'Bright yellow with a soft lavender counterpoint',
intro:'Clear Yellow and Warm Amber form a bright, warm pair. Pale Lilac and Quiet Lavender make the cooler side softer, while Muted Plum adds a darker purple. The combination feels cheerful without making every colour equally vivid.',
title:'A folded programme for an open studio',
caption:'Yellow leads the cover, while pale lilac opens the inside page. Lavender holds the programme detail, amber marks the lower edge, and plum gives the pale surfaces a darker reading colour.',
art:({s,b,t,k})=>`<div class="pe-joyful-programme">${s(2,`${k('THE OPEN STUDIO')}${t('A little<br>more joy.','font-family:Arial,sans-serif;font-weight:750;font-size:34px')}${b(3,'height:18px;width:72%;margin-top:30px')}`,'padding:26px 20px;border-left:9px solid var(--p4)')}${s(0,`${k('COME IN · LOOK AROUND')}${s(1,`${t('Meet.<br>Make.<br>Play.','font-size:26px')}`,'padding:18px 14px;margin-top:23px;border-radius:65px 65px 3px 3px')}${b(3,'height:9px;margin-top:15px')}`,'padding:26px 18px')}</div>`
};
export const joyfulDepth={
lead:'The yellow gives this palette an immediate lift, but its purple family is much softer. The folded programme below keeps both characters visible: an energetic cover, a quieter inside page and a darker plum that connects them.',
heading:'The yellows and purples do not have equal strength',
colour:'Clear Yellow is light and vivid, while Warm Amber is darker and more orange. Pale Lilac is close to an off-white with a purple cast, and Quiet Lavender has a clearer purple colour without becoming as strong as the yellow. Muted Plum is darker again, with a red-purple tint. The result combines bright warmth with softer cool colours; it is not a group of five equally bright accents.',
reasonHeading:'Why yellow leads the cover',
reason:['The yellow cover establishes the cheerful first impression. The amber mark belongs to the same warm family, but its darker orange makes it distinguishable against yellow. Pale Lilac forms the other page, giving the programme a quieter place for a second message without adding a new white.',
'Lavender becomes a broad inset on that light page, so its small purple difference is visible. Plum supplies the dark edge and suitable wording on the pale surfaces; extra neutral ink handles any small words that need a stronger pair. The two pages share the palette without being identical. The comparison swaps the large yellow and pale-lilac areas so you can see how much the first impression depends on which colour has the cover.']
};
export const joyfulComparison={original:'Yellow cover',variation:'Lilac cover',swap:[2,0],note:'Swap Clear Yellow and Pale Lilac. The cover becomes softer and cooler, while yellow moves to the inside page. Lavender, amber and plum keep their positions, showing a change of emphasis with the same five colour values.'};
