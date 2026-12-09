export default {
'vintage-serene':{
heading:'Rose and blue softened by a green dark end',
intro:'Soft Silver and Muted Rose form a light, dusty opening. Quiet Blue is similarly restrained, so the shift from pink to blue feels gentle rather than abrupt. Deep Teal bridges that blue to Dark Evergreen, which is greener and considerably darker. The palette feels calm without becoming a uniform pastel group: its two deep shades give the soft middle colours a more substantial setting.',
title:'A notebook with a contrasting belly band',
caption:'Muted Rose covers the notebook and Quiet Blue wraps around it. Silver, teal and evergreen form the spine and lower details, giving the soft pink–blue relationship a grounded finish.',
art:({s,b,t,k})=>s(1,`${k('NOTES FOR AN ORDINARY DAY')}${t('Make a<br>little room.','font-size:32px')}${s(2,k('THOUGHTS WORTH KEEPING'),'padding:16px;margin:24px -22px 16px;border-bottom:6px solid var(--p3)')}${b(4,'height:7px;width:42%')}`,'padding:28px 22px;max-width:330px;margin:auto;border-left:14px solid var(--p0);border-radius:2px 9px 9px 2px')},
'autumn-refined':{
heading:'A cool sage note within warm neutrals',
intro:'Soft Ecru and Warm Gray are subdued, yellow-leaning neutrals. Muted Sage shares their quiet character but adds a greener, cooler direction. Deep Burgundy breaks away with a much stronger red, while Warm Black provides a near-black endpoint. The group feels restrained until the burgundy appears; that difference in saturation gives the red a strong presence even among the deeper shades.',
title:'A restrained exhibition invitation',
caption:'Ecru gives the invitation breathing room. A burgundy side panel supplies the chromatic emphasis, while sage and warm gray soften the transition to the black reading details.',
art:({s,b,t,k})=>`<div class="pe-exhibition">${s(3,`${k('AN OPEN INVITATION')}${t('In good<br>company.','font-size:29px')}`,'padding:27px 20px')}${s(0,`${k('THE STUDIO EXHIBITION')}${b(2,'height:55px;width:66%;border-radius:60px 60px 0 0;margin:22px 0')}${s(1,k('Come in. Look closer.'),'padding:12px;border-bottom:5px solid var(--p4)')}`,'padding:27px 17px')}</div>`},
'summer-sunlit':{
heading:'Apricot and orange meeting softened teal',
intro:'Soft Apricot starts the warm side gently, then Warm Orange and Muted Terracotta add more colour and depth. Soft Teal and Deep Teal introduce the opposing cool family, with the deeper teal giving the group a firmer edge. The contrast is sunny but not purely bright: the terracotta and softened teal reduce the sharpness of an ordinary orange–blue pairing.',
title:'A shipping box with a teal paper band',
caption:'Apricot and terracotta form the box, while teal crosses it as a broad band. The orange seal and deep teal edge keep the warm–cool meeting clear at a small scale.',
art:({s,b,t,k})=>`<div class="pe-parcel">${s(2,'','position:absolute;inset:22px 3px 0 15%;transform:skewY(-3deg)')}${s(0,`${s(3,`${k('A LITTLE SOMETHING')}${t('Sent with<br>care.','font-size:29px')}`,'padding:25px 18px;border-left:7px solid var(--p4)')}${s(1,k('FOR YOU'),'width:70px;height:70px;border-radius:50%;display:grid;place-items:center;position:absolute;right:18px;bottom:16px')}`,'padding:24px 0 45px;position:relative;width:90%;transform:rotate(-3deg)')}</div>`},
'autumn-vibrant':{
heading:'Citron and violet with an olive undertone',
intro:'Bright Citron is a yellow with a green edge, and Muted Gold gives it a quieter, deeper relative. Soft Violet and Deep Violet provide the opposing purple family. Deep Olive echoes the citron’s green undertone at the darkest end. The result is more unusual than a straightforward yellow–purple pairing: the olive and gold give the bright contrast an earthy pull.',
title:'An independent record sleeve',
caption:'A citron disc interrupts the violet cover, making the opposing hues visible immediately. Gold, lavender and olive complete the sleeve as separate bands and lettering surfaces.',
art:({s,b,t,k})=>s(3,`${k('INDEPENDENT RELEASE')}${b(0,'height:145px;width:145px;border-radius:50%;margin:14px auto;border:18px solid var(--p2)')}${s(4,`${t('A different<br>kind of bright.','font-size:25px')}${b(1,'height:8px;width:65%;margin-top:12px')}`,'padding:15px 18px;margin:0 -20px -22px')}`,'padding:22px 20px;max-width:360px;margin:auto')},
'autumn-rust':{
heading:'Stone and taupe warmed by a concentrated rust',
intro:'Pale Stone, Warm Putty and Muted Taupe sit close together in a subdued beige-gray range. Deep Rust is redder, warmer and more saturated than those three, making it the distinctive colour in the group. Dark Umber adds depth without introducing a cool black. This is an earthy palette with a quiet base and a deliberate rusty interruption, rather than five equally strong autumn colours.',
title:'A retail tag with a rust reverse',
caption:'The stone-and-putty front stays quiet beside the rust reverse. Taupe forms the hanging strap and umber provides the deeper detail, so rust can remain the clearly warmer member.',
art:({s,b,t,k})=>`<div class="pe-retail-tags">${b(2,'height:45px;width:15px;margin:0 auto -6px;position:relative;z-index:2')}${s(3,`${b(1,'height:5px;margin-top:20px')}${b(0,'height:55px;width:55%;border-radius:50%;margin-top:20px;margin-left:auto')}`,'position:absolute;right:0;top:48px;width:60%;padding:28px 18px 24px;transform:rotate(9deg)')}${s(0,`${k('MADE TO KEEP')}${t('Simply<br>useful.','font-size:29px')}${s(1,k('GOOD THINGS, LESS NOISE'),'padding:13px 10px;margin-top:22px;border-bottom:5px solid var(--p4)')}`,'position:relative;width:67%;padding:32px 18px 20px;transform:rotate(-5deg)')}</div>`},
'spring-hushed':{
heading:'Pale lilac and rose with a quiet cocoa edge',
intro:'Chalk White, Warm Ecru and Powder Lilac are all light, but their undertones differ: neutral, yellow-beige and cool purple. Grey Rose gives the lilac a slightly warmer, deeper companion. Soft Cocoa is the only markedly dark shade, and it is softened rather than black. The small changes in temperature are the attraction here; this palette has a hushed character that would be lost if every pale shade were treated as plain white.',
title:'A folded appointment card',
caption:'Lilac and rose show at the opening of the chalk-white card. Ecru supplies a warmer inner strip, while cocoa keeps the short message clear without adding a harsh black.',
art:({s,b,t,k})=>`<div class="pe-folded">${s(2,`${b(3,'height:62px;width:35%;margin-top:25px;margin-left:auto')}${b(1,'height:13px;margin-top:12px')}`,'position:absolute;inset:0 0 0 12%;padding:25px;transform:rotate(4deg)')}${s(0,`${k('A MOMENT FOR YOU')}${t('See you<br>soon.','font-size:34px')}${b(4,'height:3px;width:48%;margin-top:25px')}`,'position:relative;width:75%;padding:30px 22px;box-shadow:4px 4px 0 var(--p1)')}</div>`},
'vintage-soft':{
heading:'Linen and blush with gold, sage and navy',
intro:'Warm Linen and Muted Blush make a soft, warm pair, with the blush carrying a little more red. Soft Gold adds a richer yellow note, while Quiet Sage introduces a muted green. Ink Navy is a cool, dark contrast to all four. The group feels mellow but varied: it combines several families at restrained saturation instead of relying on a single pink or beige progression.',
title:'A bookshop bookmark and paper wrap',
caption:'The navy bookmark gives gold a crisp setting, while the linen wrap keeps the overall group soft. Sage and blush appear as paper details rather than competing reading colours.',
art:({s,b,t,k})=>`<div class="pe-bookmark-wrap">${s(0,`${k('THE READING ROOM')}${b(2,'height:78px;margin:30px 0 12px')}${b(3,'height:15px;width:68%')}`,'width:78%;padding:25px;transform:rotate(-4deg)')}${s(4,`${k('ONE MORE CHAPTER')}${t('Stay<br>awhile.','font-size:27px')}${b(1,'height:55px;margin-top:26px;border-radius:50% 50% 0 0')}`,'position:absolute;right:4%;top:0;width:44%;padding:27px 18px;border-bottom:10px solid var(--p2);transform:rotate(5deg)')}</div>`},
'summer-balanced':{
heading:'Clear cyan against a muted yellow-gold family',
intro:'Clear Cyan is cooler and cleaner than the three yellow-leaning shades beside it. Pale Ecru, Muted Ochre and Deep Olive Gold form a subdued progression, with Soft Chalk opening the light end. That imbalance is what makes the group interesting: one clear blue can refresh an otherwise earthy combination. It feels brighter than a purely ochre palette, but more grounded than a group of clear primary colours.',
title:'A presentation folder with a cyan pocket',
caption:'The chalk folder opens onto a cyan pocket, with an ochre insert providing the warm counterpart. Ecru and olive gold connect the paper layers without weakening the blue–gold distinction.',
art:({s,b,t,k})=>s(0,`${k('THE IDEAS FILE')}${t('A fresh<br>perspective.','font-size:29px')}<div style="display:grid;grid-template-columns:1fr 1fr;margin-top:18px;align-items:end">${s(3,`${k('NOTES TO SHARE')}${b(4,'height:5px;width:60%;margin-top:22px')}`,'padding:18px 13px 36px;border-top:8px solid var(--p1)')}${s(2,k('KEEP EXPLORING'),'padding:37px 13px 18px;clip-path:polygon(0 15%,100% 0,100% 100%,0 100%)')}</div>`,'padding:24px 22px 0;max-width:420px')},
'summer-spirited':{
heading:'Amber and orange with violet and green',
intro:'Warm Amber and Lively Orange share a warm family but differ noticeably in depth. Soft Violet and Deep Indigo provide a cooler purple direction, while Clear Green adds a separate, moderately muted note. None of the colours is near white, so the palette feels full rather than airy. Amber offers the lightest pause; indigo is a firm anchor without the neutrality of black.',
title:'A creative-workshop pass',
caption:'Amber leaves an open reading area inside the violet pass. Orange and green become distinct badges, while indigo supplies the deeper edge. Their unequal areas keep the multi-hue group organised.',
art:({s,b,t,k})=>s(0,`${k('THE MAKERS’ AFTERNOON')}${s(1,`${t('Try something<br>new.','font-size:31px')}<div class="pe-badge-row">${s(2,k('MAKE'),'padding:12px 15px;border-radius:50%')}${s(3,k('SHARE'),'padding:12px 15px;border-radius:3px')}</div>`,'padding:24px 20px;margin-top:17px;border-bottom:7px solid var(--p4)')}`,'padding:20px;max-width:395px;margin:auto')},
'winter-bold':{
heading:'A cold blue range interrupted by a deep red',
intro:'Pale Ice and Clear Blue lead into a markedly deeper cyan, creating a cool family with a broad light-to-dark range. Vivid Red introduces the only warm hue, and Blue Black adds a nearly black blue endpoint. The red is rich rather than neon-bright. Against the icy shades it feels particularly concentrated, while the dark cyan gives the group more depth than a simple pale-blue-and-red pairing.',
title:'An outdoor collection label',
caption:'Pale Ice keeps the label open, with cyan and blue forming the cool side panel. The red collection mark stays separate from the blue-black wording, making its warmer character easy to locate.',
art:({s,b,t,k})=>`<div class="pe-outdoor-label">${s(2,`${b(1,'height:95px;clip-path:polygon(0 100%,50% 0,100% 100%);margin-top:10px')}${b(4,'height:36px;margin-top:12px')}`,'padding:20px 12px')}${s(0,`${k('THE OUTDOOR EDIT')}${t('Go a little<br>further.','font-size:30px')}${s(3,k('BUILT FOR EVERYDAY'),'padding:11px 12px;margin-top:24px')}`,'padding:25px 18px')}</div>`}
};
