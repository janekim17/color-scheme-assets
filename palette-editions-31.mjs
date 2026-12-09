export default {
'winter-crimson':{
heading:'A concentrated red against cool gray-blue',
intro:'Hushed Blue Gray and Balanced Gray establish a cool, restrained setting. Focused Red is warmer and more saturated, so it stands out without needing to be the lightest colour. Velvet Burgundy connects that red to the dark end, while Deep Charcoal is cooler and more neutral. The contrast comes from both hue and saturation: the red feels particularly clear because the surrounding blue and gray stay quiet.',
title:'An editorial event ticket',
caption:'The red ticket end is deliberately broad, balanced by a blue-gray reading area. Burgundy, gray and charcoal separate the fold, border and wording, preserving a cool setting around the warm accent.',
art:({s,b,t,k})=>`<div class="pe-crimson-ticket">${s(3,`${k('AN EVENING OF IDEAS')}${t('Join<br>in.','font-size:40px')}`,'padding:24px 18px;border-bottom:12px solid var(--p4)')}${s(0,`${k('THE STUDIO CONVERSATIONS')}${t('A different<br>point of view.','font-size:28px')}${b(1,'height:14px;margin-top:24px')}`,'padding:24px 18px;border-left:3px dashed var(--p2)')}</div>`},
'vintage-neutral':{
heading:'Cool gray, sage and taupe with a rusty red',
intro:'Pale Cool Gray is lighter and bluer than Quiet Sage and Warm Taupe. Those three softened shades create a varied neutral setting rather than a single beige range. Burnished Rust adds a distinctly red-brown warmth, and Soft Charcoal supplies a clearer dark endpoint. Despite the neutral title, the rust matters: it gives the otherwise quiet group a recognisable point of colour without overwhelming its gray and green undertones.',
title:'An architecture brochure spread',
caption:'Cool gray and taupe form two different paper fields. Rust becomes a strong vertical chapter strip, while sage and charcoal keep the quieter side connected to the warm accent.',
art:({s,b,t,k})=>`<div class="pe-architecture">${s(0,`${k('FORM & SPACE')}${t('Built for<br>daily life.','font-size:29px')}${b(1,'height:48px;width:62%;margin-top:25px')}`,'padding:24px 18px;border-left:13px solid var(--p2)')}${s(4,`${b(3,'height:95px;width:65%;margin-top:8px')}${k('A CLOSER LOOK AT THE ORDINARY')}`,'padding:24px 15px;display:flex;flex-direction:column;gap:24px')}</div>`},
'winter-frosted':{
heading:'Blush softened by denim and lavender',
intro:'Quiet Blush brings a warm pink-beige light end to a mostly cool palette. Muted Denim and Hushed Lavender soften the move towards Deep Blue, while Cool Charcoal gives the group a gray-blue dark anchor. The middle shades are restrained rather than icy-bright. Blush is what makes the combination feel less severe: it contrasts in temperature while sharing the muted quality of the blues.',
title:'A cover tile for a conversation series',
caption:'Blush lettering and a lavender panel soften the deep-blue cover. Denim and charcoal create the side and lower fields, giving the cool shades separate areas without turning the example into a wall of similar blue.',
art:({s,b,t,k})=>s(1,`${k('THE CONVERSATION SERIES')}${t('Quiet<br>conversations.','font-size:32px')}<div style="display:grid;grid-template-columns:3fr 1fr;gap:12px;margin-top:22px">${s(3,k('ROOM FOR ANOTHER VIEW'),'padding:17px;border-radius:35px 35px 2px 2px;min-height:70px')}${b(2,'min-height:70px')}</div>${s(4,k('LISTEN A LITTLE CLOSER'),'padding:14px;margin:20px -23px -23px;border-left:9px solid var(--p0)')}`,'padding:23px;max-width:400px')},
'spring-soft':{
heading:'Tender blue within a warm apricot family',
intro:'Soft White and Warm Beige keep the light end gentle rather than brilliant. Gentle Apricot and Warm Terracotta make a warm orange-brown progression, with the terracotta bringing more depth and colour. Tender Blue is the only cool hue, but it is similarly soft, so it adds variety without a harsh clash. The palette feels airy and friendly, with a clearer warm–cool distinction than its pastel character first suggests.',
title:'A friendly correspondence card',
caption:'The beige card sits on a white paper surround. Blue forms the lower strip, and apricot frames a terracotta seal, keeping the warm and cool notes distinct rather than blending them into one pale field.',
art:({s,b,t,k})=>s(0,`${s(1,`${k('A NOTE, JUST BECAUSE')}${t('A little<br>hello.','font-size:35px')}${s(4,`${b(3,'height:47px;width:47px;border-radius:50%;margin:auto')}`,'position:absolute;right:17px;top:21px;padding:9px')}${s(2,k('GOOD THINGS ARE WORTH SHARING'),'padding:16px;margin:28px -22px -22px')}`,'position:relative;padding:27px 22px 22px;transform:rotate(-3deg)')}`,'padding:24px 20px;max-width:440px')},
'vintage-earthy':{
heading:'Olive and tan with an unexpectedly soft pink',
intro:'Soft Cream and Warm Tan make a warm, approachable pair. Muted Olive and Dark Olive bring a yellow-green depth, with enough separation from the cream to give the group structure. Playful Pink is dusty rather than bright, so it changes the mood without breaking the earthy character. That pink–olive relationship gives the palette more personality than an entirely brown-and-green combination.',
title:'A care-product carton and round seal',
caption:'Cream and tan form the carton, with two olive shades defining its side and wording. The pink seal adds a visibly warmer, softer interruption instead of becoming another brown packaging panel.',
art:({s,b,t,k})=>`<div class="pe-carton">${s(2,k('DAILY CARE'),'padding:21px 12px;display:flex;align-items:end;border-top:10px solid var(--p3)')}${s(0,`${k('GENTLE CARE')}${t('A little<br>balance.','font-size:31px')}${b(1,'height:40px;margin:24px -20px -24px')}${s(4,k('MADE WITH CARE'),'padding:16px 9px;width:92px;border-radius:50%;position:absolute;right:12px;bottom:17px')}`,'padding:24px 20px;position:relative')}</div>`},
'winter-blue':{
heading:'Deep blue-green with lilac and a warm brown accent',
intro:'Deep Teal and Quiet Navy establish a dark, cool base, while Hushed Blue opens a softer middle step. Pale Lilac is much lighter but retains a slight pink-purple cast, avoiding the starkness of a pure white. Soft Terracotta introduces the only warm brown. The palette can feel immersive and calm, with the lilac and terracotta preventing the deep blues from becoming an undifferentiated dark mass.',
title:'A calm digital reading page',
caption:'Pale Lilac makes a light reading inset inside the deep teal page. Navy and hushed blue give the header its own cool layers, while terracotta marks a short quotation rather than every line of text.',
art:({s,b,t,k})=>s(0,`${s(1,k('THE READING ROOM'),'padding:13px 16px;margin:-20px -20px 20px;border-bottom:7px solid var(--p2)')}${s(3,`${k('A SMALL ESSAY')}${t('Take a<br>longer view.','font-size:30px')}${s(4,k('There is room to slow down.'),'padding:14px;margin-top:21px;border-left:4px solid var(--p0)')}`,'padding:22px 20px')}`,'padding:20px;max-width:460px')},
'autumn-amber':{
heading:'Radiant yellow inside a very dark warm range',
intro:'Velvet Black and Deep Plum are both very dark, with plum carrying a faint violet direction. Dark Umber introduces a richer brown; Warm Copper moves the same warm side towards orange. Radiant Gold is dramatically lighter and brighter than all four. This wide separation makes the palette feel concentrated and luminous, although the colours themselves do not specify metallic ink or a glowing material.',
title:'A dark gift box with a gold card',
caption:'Gold separates the plum lid from the black box, making the two dark colours easier to locate. Copper and umber form the accompanying card and sleeve; the gold is a flat colour, not a simulated metallic finish.',
art:({s,b,t,k})=>`<div class="pe-dark-gift">${s(0,`${s(1,`${k('THE EVENING EDIT')}${t('A brighter<br>kind of dark.','font-size:29px')}`,'padding:22px;border:3px solid var(--p4)')}${s(2,k('A KEEPSAKE'),'padding:13px;margin-top:13px;border-left:10px solid var(--p3)')}`,'padding:17px 17px 22px;width:83%;transform:rotate(-3deg)')}${s(4,`${k('FOR YOU')}${b(3,'height:29px;margin-top:17px')}`,'padding:16px;position:absolute;right:0;bottom:0;width:37%;transform:rotate(6deg)')}</div>`},
'snowy-berries-winter':{
heading:'Quiet greens with coral and an ochre warmth',
intro:'Soft Silver gives this group a pale, slightly cool opening. Muted Sage and Grounded Green make a subdued green progression, while Muted Coral adds a warmer red-orange contrast. Warm Ochre links that coral to the earthy side of the greens. The palette feels composed rather than stark: its red is softened, its greens are grayish, and the ochre prevents the contrast from reading as a simple red-and-green pair.',
title:'A folded thank-you card with a paper seal',
caption:'Silver keeps the card light and Grounded Green provides a deeper edge. A coral seal and ochre band bring two different warm notes, while sage connects the envelope to the quieter green family.',
art:({s,b,t,k})=>`<div class="pe-thankyou">${s(1,`${b(4,'height:32px;margin-top:40px')}`,'position:absolute;inset:25px 0 0 20%;padding:20px;transform:rotate(5deg)')}${s(0,`${k('A SMALL NOTE OF APPRECIATION')}${t('Made better<br>by you.','font-size:30px')}${b(2,'height:5px;width:60%;margin-top:25px')}${s(3,k('THANK YOU'),'position:absolute;right:15px;bottom:14px;width:77px;height:77px;display:grid;place-items:center;border-radius:50%')}`,'position:relative;width:85%;padding:28px 20px 55px;border-top:7px solid var(--p4)')}</div>`},
'vintage-muted':{
heading:'Two clear blues with softened pink and red',
intro:'Soft Azure and Clear Cyan are close in depth but differ in direction: cyan is greener, while azure stays more distinctly blue. Quiet Gray is pale with a slight green cast, offering a softer pause between them and the warm colours. Muted Vermilion introduces a concentrated red-orange, and Gentle Pink softens that warmth. The appeal is the balance between fresh blues and dusty warm shades, rather than an entirely muted or entirely bright mood.',
title:'A small creative-studio homepage',
caption:'Azure and cyan divide the identity and illustration, with gray opening the page. Pink makes a quieter inset and vermilion marks the action. An added dark ink handles small wording where the five extracted colours do not provide enough contrast.',
art:({s,b,t,k})=>s(2,`${s(0,k('COMMON GROUND · CREATIVE STUDIO'),'padding:13px 16px;margin:-20px -20px 20px')}<div class="pe-studio-hero"><div>${t('Fresh ideas.<br>A human touch.','font-size:29px')}${s(3,k('EXPLORE OUR WORK'),'padding:11px 13px;width:max-content;margin-top:18px')}</div>${b(1,'height:145px;border-radius:70px 70px 4px 4px;border-bottom:24px solid var(--p4)')}</div>${s(4,k('A SMALL STUDIO WITH ROOM FOR BIG IDEAS'),'padding:14px;margin-top:18px')}`,'padding:20px;max-width:490px')}
};
