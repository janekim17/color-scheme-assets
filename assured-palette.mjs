export const assuredEdition={
 heading:'Two cool colours, a warm bronze and a deep neutral',
 intro:'Teal and blue are the colourful centre of this palette. A warm bronze interrupts their coolness, while an almost-white and a near-black create a much wider light-to-dark range.',
 title:'A small exhibition programme',
 caption:'The programme has a dark front, pale lettering and a pale page peeking out behind it. Bronze forms a narrow spine. Teal makes the lower arch and blue the smaller circle. Change the cover to compare a dark, concentrated version with a lighter, more open one.',
 art:({s,b,t,k})=>`<div class="pe-assured-book">${b(0,'position:absolute;inset:7px 0 0 11px;border:1px solid #00000012')}${s(4,`${b(1,'position:absolute;left:0;top:0;bottom:0;width:13px')}<div class="pe-assured-copy">${k('AN EVENING OF NEW IDEAS')}${t('Open<br>studio','font:500 42px/1.02 Georgia,serif;letter-spacing:-1.5px')}${b(1,'height:3px;width:40px;margin-top:20px')}</div><div class="pe-assured-motif">${b(2,'position:absolute;left:0;right:0;top:23px;height:136px;border-radius:130px 130px 0 0')}${b(3,'position:absolute;width:93px;height:93px;border-radius:50%;right:16px;top:0')}${b(4,'position:absolute;width:93px;height:12px;right:16px;top:88px')}</div>`,'position:relative;min-height:355px;overflow:hidden;margin:0 10px 10px 0;padding:30px 22px 0 31px')}</div>`
};
export const assuredDepth={
 lead:'This palette puts two clear cool colours beside a warm, muted bronze. Its almost-white and near-black give the middle colours room to change character. A small programme-cover study compares the same blue-and-teal motif on a dark front and a pale one.',
 heading:'Blue and teal are neighbours; bronze changes the temperature',
 colour:'Clear Teal leans greener than Assured Blue, so the two feel related without being identical. Warm Bronze adds a quieter orange-brown note beside them. Soft Porcelain is very light with only a small green-gray cast; Deep Olive Black is so dark that its olive warmth is subtle. These endpoints have a stronger light-to-dark difference than the teal and blue have with each other. Their position can therefore change the whole impression even when the colourful motif stays the same.',
 reasonHeading:'Why the cool motif sits on a dark cover',
 reason:[
 'Deep Olive Black fills the front cover, allowing Soft Porcelain lettering to read clearly above the motif. The bronze spine is narrow but visible along the edge; it introduces warmth without competing with the two cool shapes. Teal receives the broader arch and blue the smaller circle, so their related hues can be seen next to each other rather than scattered into unrelated details.',
 'The variation exchanges the pale and dark colours. The front becomes pale, its lettering becomes dark, and the exposed page behind it becomes dark too. Teal, blue and bronze keep exactly the same shapes and places. The motif now feels less luminous against its lighter surroundings. A small gap across the lower part of the blue circle uses the cover colour, keeping its shape distinct from the teal arch in both versions. This is useful because hue alone gives these two middle colours only a modest reading edge.'
 ]
};
export const assuredComparison={original:'Dark front cover',variation:'Pale front cover',swap:[0,4],note:'Exchange the almost-white and near-black. The cover, lettering and exposed page reverse their light-to-dark relationship. Bronze, teal and blue keep their colours, sizes and positions, so their different appearance comes from their new surroundings.'};
