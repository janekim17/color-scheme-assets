const first='#F6C4A7',last='#514779';
const comparison=(label,gradient)=>`<figure><div style="height:150px;background:${gradient};border:1px solid #aaa" role="img" aria-label="${label}"></div><figcaption>${label}</figcaption></figure>`;
export const gradientLesson={
 slug:'linear-vs-radial-gradients',title:'Linear vs radial gradients: direction, centre and colour stops',
 description:'Compare linear and radial gradients using the same two colours. See how direction, the centre and stop positions change the colour transition.',
 image:'color-101-gradients.svg',category:'33 / Digital colour',datePublished:'2026-12-01',
 article:()=>`<article class="learn-article november-lesson"><a class="post-back" href="color-101.html">← All Color 101 guides</a>
 <header class="learn-heading"><p class="eyebrow">Color 101 / Digital colour</p><h1>Linear vs radial gradients: direction, centre and colour stops</h1><p class="learn-deck">Two colours can form a sweep across a surface or spread outward from a point. Compare the shape of the transition before adding more colours.</p><p class="learn-byline">By Color Scheme Studio · December 1, 2026</p></header>
 <section><h2>Keep the colours fixed and change the geometry</h2><p>A linear gradient changes colour along a straight axis. A radial gradient spreads colour outward from a centre, with circular or elliptical contours. Both can use the same two endpoint colours. Their different geometry changes where the lightest and darkest areas fall.</p>
 <div class="lesson-row"><div class="lesson-chip">${comparison('Linear — pale peach on the left, muted violet on the right',`linear-gradient(to right,${first},${last})`)}</div><div class="lesson-chip">${comparison('Radial — pale peach in the centre, muted violet toward the edge',`radial-gradient(ellipse at center,${first},${last})`)}</div></div>
 <p>These original examples use <code>${first}</code> and <code>${last}</code> in equal-sized boxes. A linear sweep gives the whole left edge a lighter area. The radial version gathers that light in the middle. If you are making a cover or background, compare that placement with the space your title needs.</p></section>
 <section><h2>Give the transition a direction or a centre</h2><p>In CSS, <code>to right</code> sends a linear gradient from left to right. Changing it to <code>to bottom</code> rotates the transition. A radial gradient can place its centre with a position such as <code>at 30% 40%</code>. This shifts the origin toward the left and slightly above the middle of the box.</p>
 <pre><code>background: linear-gradient(to right, #F6C4A7, #514779);

background: radial-gradient(
  ellipse at 30% 40%, #F6C4A7, #514779
);</code></pre>
 <p>Try duplicating a blank cover and moving only the gradient centre in one copy. Keep the title position and endpoint colours unchanged. You can then see whether the change creates a useful light area or simply moves a distraction behind the wording.</p></section>
 <section><h2>Colour stops control where a colour arrives</h2><p>A colour stop combines a colour with an optional position. In a simple two-colour gradient, the colours usually sit at the start and end. Moving those stops changes how much space is available for the transition.</p>
 ${comparison('Peach stays solid to 35%; the transition finishes in violet at 75%',`linear-gradient(to right,${first} 35%,${last} 75%)`)}
 <pre><code>background: linear-gradient(
  to right, #F6C4A7 35%, #514779 75%
);</code></pre>
 <p>This version leaves a wider uninterrupted peach area at the left. Between 35% and 75%, the colours blend. After 75%, the violet continues to the edge. The percentages describe positions within this gradient. They locate the stops so you can reproduce this specific example.</p></section>
 <section><h2>Check the result at its final size</h2><p>Preview the gradient inside the actual shape you will export. A narrow banner and a square cover can distribute the same transition differently, particularly with a radial gradient. Read any overlaid wording across every background area it touches. If part of the text becomes difficult to see, adjust the placement or give the text a consistent supporting surface.</p><p>Save the endpoint colours, direction or centre, and stop positions together. Those details describe the gradient more clearly than a note asking for a “soft peach-to-purple background.”</p></section>
 <section class="learn-sources"><h2>Sources and examples</h2><p>The colour comparisons and cover exercise are original examples for this guide.</p><p><a href="https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/gradient/linear-gradient">MDN — linear-gradient() axes and colour stops</a></p><p><a href="https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/gradient/radial-gradient">MDN — radial-gradient() centres and shapes</a></p></section></article>`
};

