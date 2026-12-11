export const confidentEdition={
 heading:'Clear cool blues with a concentrated red interruption',
 intro:'Pale blue and deeper teal form the cool family. A single red breaks away from it, while chalk and blue-black give the group a broad light–dark range.',
 title:'A compact exhibition poster',
 caption:'Chalk holds the message, with blue-black wording above a teal graphic field. Sky blue becomes an exposed side strip and red a single circular mark. The original poster keeps the broad field cool; the variation reverses the red and teal areas.',
 art:({s,b,t,k})=>`<div class="pe-confident-poster">${s(0,`${k('STUDIO EXHIBITION')}${t('New<br>perspectives.','font:750 36px/1.05 Arial,sans-serif;letter-spacing:-1.5px')}`,'padding:25px 24px 22px;border-left:8px solid var(--p4)')}<div class="pe-confident-graphic"><div style="background:var(--p2);min-height:185px;border-left:8px solid var(--p4);display:grid;place-items:center">${b(3,'height:130px;width:130px;border-radius:50%;margin:26px auto')}</div>${b(1,'min-height:185px')}</div>${s(4,`${k('A FRESH WAY TO LOOK')}`,'padding:13px 23px')}</div>`
};
export const confidentDepth={
 lead:'A red mark gives this cool palette a decisive, graphic character. Chalk and sky blue bring openness, while teal and blue-black give the group a darker side. The poster below keeps those differences visible instead of treating every colour as an equally strong accent.',
 heading:'A light blue, a deeper teal and a single red',
 colour:'Open Sky is a light, softened blue; Focused Teal is greener and noticeably darker. They belong together without looking like copies of one another. Signal Red is concentrated and darker than its vividness might suggest. Deep Ink is a blue-black rather than a second vivid blue, and Soft Chalk has a faint warm cast. That slightly warm light end makes the cooler surfaces feel less clinical.',
 reasonHeading:'Why the red begins as one clear shape',
 reason:[
 'The chalk area gives the short title a stable reading surface. Deep Ink handles the wording and narrow left edge, establishing a strong light–dark structure before the more colourful region begins. Teal receives the broad lower field, and sky blue remains an exposed strip rather than being hidden behind the red mark. All five selected colours are visible in the original.',
 'The red circle interrupts the cool field through hue, shape and position. Its boundary with teal is not especially strong in light–dark terms, so it remains a large decorative mark rather than small lettering. The variation exchanges red and teal while leaving the geometry and title fixed. Red becomes the broad field and teal the circle: the warmer first impression comes from distribution, not a brighter red code.'
 ]
};
export const confidentComparison={original:'Cool field, red mark',variation:'Red field, cool mark',swap:[2,3],note:'Focused Teal and Signal Red exchange places. The circle, side strip, reading area and five colour values stay fixed. The larger red field makes the poster warmer and more insistent; teal becomes a smaller interruption.'};
