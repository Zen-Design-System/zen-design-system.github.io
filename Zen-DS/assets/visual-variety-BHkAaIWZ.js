var e=`# Visual variety: a screen that doesn't look generated

**These are principles, not rules**, like \`design-principles.md\` and \`dashboard-layout.md\` next to this file. A screen can
pass every check and still look like every other generated screen: correct, even, and forgettable. This file says where
that sameness comes from and which levers Zen already has against it. It never changes a component: variety comes from
**which** component, **how big**, **where**, and **what sits next to it**.

Source: the user, 2026-12-23, with two reference dashboards (a course app and a medical one), and Zen's
\`DashboardTemplate\`, rebuilt this way on the same data with Zen components only: read it as the worked example.

## 1. What makes a screen look generated

| The tell | Why it bores | Instead |
| --- | --- | --- |
| Four KPI cards that differ only in their words | nothing is first, so nothing is read | §2: give each figure the form its question asks for |
| Every row cuts straight across the page (4, then 2, then 2) | the eye sees shelves | §3: columns whose cards end at different heights |
| Every card is the same white box with the same inside | one level of depth | §4: three levels of shape |
| The same gap inside everything | groups and pages look equally close | §5: spacing that jumps |
| A different hue on every icon | colour without meaning is noise | §6: one accent, one dark anchor |
| A 28px title, a 32px figure, a 28px heading | no contrast of scale | §7: one large jump |
| Icons and text only | nobody lives there | §8: one picture, real faces |

One or two of these on a screen are fine. Four together are the generated look.

## 2. One form per question

Before you place a MetricCard, ask what the figure is *for*. Give it that form, and drop the ones with no job.

| The question | Form |
| --- | --- |
| How are we doing, and since when? | the hero: a Display figure and its trend **inside** the chart card, not in a KPI card above it |
| How far along is each? | rows: DockIcon, name, ProgressBar, a large percentage at the end (Heading/2, or Heading/4 on a page that already has eight text styles) |
| What needs me? | the one Solid Neutral card: the figure, one sentence, one Button |
| How is it split? | DonutChart or a category bar |
| What is next? | tiles for today, the current one tinted |
| Who or what is this about? | a picture card with an AvatarStack |

- **Don't say a figure twice.** Revenue in a KPI card *and* above its chart is one figure too many.
- **Neighbours differ.** Two cards that touch should not share both form and size. True peers (plans, products, a
  comparison) are the exception: there, sameness is the message.
- **A KPI row is a choice, not the opening move.** Keep it where people really compare the four figures every day (an
  operations desk). \`dashboard-layout.md\` §4 has its recipes.

## 3. Columns that break the shelves

Two ways to fill 12 parts, both in one grid with \`md\` 16 gaps:

- **Rows** (\`dashboard-layout.md\` §4): 3·3·3·3 over 8·4. Calm, easy to scan, best for comparing.
- **Columns**: 6 · 3 · 3, each a Stack of two cards with **different** heights. The seams no longer line up across the
  page, yet every column starts and ends on the same line. Best for an overview, a home, a personal page.

\`\`\`tsx
<Grid columns={{ desktop: 12, tablet: 6, mobile: 1 }} gap="md">
  <Stack gap="md" span={{ desktop: 6, tablet: "full", mobile: "full" }}>{/* hero 432 · progress rows, fills */}</Stack>
  <Stack gap="md" span={{ desktop: 3, tablet: 3, mobile: "full" }}>{/* Solid card 244 · today, fills */}</Stack>
  <Stack gap="md" span={{ desktop: 3, tablet: 3, mobile: "full" }}>{/* picture card 412 · donut, fills */}</Stack>
</Grid>
\`\`\`

- **The hero's column comes first** in the code. On a tablet it takes the row and the two narrow columns pair under it;
  put it in the middle and the tablet gets a hole beside the first column.
- **The last card of each column takes \`height="fill"\`** (Box), so the feet meet. Seams staggered, feet level: that is
  the difference between composed and accidental.
- **Columns that touch stagger by a clear step** (here 188px and 168px). Seams 8px apart look like a mistake.
- **Fill the slack with content**: one more row, or a closing Button. Never with an empty band.

## 4. Corner radius: three levels, and corners that nest

Use shape to show depth. Three levels are enough:

1. **Card**: 2XLarge 24.
2. **Tile inside a card** (a picture, an agenda item): Large 16.
3. **Control or label** (Button, Chip, Badge, Avatar): what the component draws, usually a full round.

- **Nested corners share a centre: inner radius = outer radius − padding.** Card 24 with padding \`xs\` 8 holds tiles of
  16. That is the **tray**: \`<Box surface="surface" radius="2xl" padding="xs">\` with \`radius="lg"\` children.
- **A tray shows its content almost to the edge**, a padded card (24) keeps it well inside. Alternating the two is the
  cheapest variety there is. In a tray, text blocks add \`md\` 16 of their own, so their left edge (8 + 16) meets the
  padded cards' 24.
- **A tile is a Box, never a Card in a Card.** On a white card it takes \`surface-alt\`, or one \`support-…-subtle\` tint.
- **Change the character of a whole product with the radius mode**, not with a radius on one card: ZenProvider
  \`radius="rounded"\` (pills, friendly), \`"smooth"\` (soft squares, calm), \`"standard"\` (compact, technical), \`"luxury"\`
  (almost square, editorial). One mode per product.

- **In Figma** the tray is an auto layout frame: Surface/Default, \`Corner-Radius/2XLarge\`, \`Padding/XSmall\`, with tiles on
  \`Corner-Radius/Large\`. The dark card is Card \`Theme=Solid\`, \`Color=Neutral\`.

## 5. Spacing that jumps

Even spacing is the quietest way to look generated. Keep the ladder, but use its ends:

- **Tight inside** (\`3xs\`–\`xs\`): a title and its caption, a figure and its trend read as one object.
- **Even between cards** (\`md\` 16): the grid stays quiet.
- **Loose around the title**: \`xl\` 24 or more above and below it, clearly more than the 16 of the grid. The empty band
  is what makes the title large.
- **Room before the action**: in the Solid card, \`xl\` between the title, the figure and the Button.

A good test: can you tell the title's gap, the grid's gap and a caption's gap apart at a glance? If two of them look
equal, widen the outer one.

## 6. One accent, one dark anchor

- **One dark anchor per screen**: a Card \`theme="solid" color="neutral"\` for the thing that needs a decision. It gives
  the eye a place to land, and it stays the strongest thing in dark mode (it turns light).
- **Echo it small, three to six times**: the Primary button, DockIcon Solid Neutral in a list, the current item's Badge.
  The echo ties the page together; without it the dark card looks pasted in.
- **The brand colour in three places at most**: the current bar of the hero, the current tile, the first chart series.
- **Colour one of many.** Grey bars with the current month in Brand say more than six pink bars. The same goes for
  tiles: one tint, the rest \`surface-alt\`.
- **Icons in one list share one treatment.** A new hue per icon needs a legend.
- **Several pastel tiles** (as in the course app reference) work when the hue is a category people know, such as a
  course or a client, and only in one column of the page.

## 7. One jump in type

- **The largest text is at least about three times the body.** At 14 body text: a Display/2 greeting (40) and a
  Display/1 hero figure (45), then straight down to Body/Extra (16) for card titles. Skip the middle: many sizes
  between 20 and 32 flatten the page.
- **Two tones in one title** (\`tone="light"\`, then Strongest) make a line of text look designed without a new size:
  "Good afternoon, **Alex**".
- **Card titles stay small.** The figure or the picture is the loud part.
- **Figures at the end of a row** can be Heading/2 on their own, without a box.

## 8. Something real

- **One picture per overview**, when the product has any: a project, a place, a product, a person. Full width in a tray,
  about 5:4. A picture that shows nothing of the content is decoration; leave it out.
- **Faces instead of icons** where the row is about people: AvatarStack with photos.
- **Sentences instead of labels** where there is a decision: "Billed over a $150,000 budget. Launch is Oct 23." beats
  "Budget variance".

## 9. Where to stop

Variety costs attention, so spend it where people look around, not where they work:

| Screen | How much |
| --- | --- |
| Home, overview, personal page, consumer app | all of it |
| Analytics, operations dashboard read daily | §4–§7; rows stay rows, so figures keep their place |
| Table, settings, form, admin list | §5 and §7 only |

Not from the references, on purpose: gradient page backgrounds and gradient bars (Zen boxes carry no gradients; user,
2026-10-14), and very light grey text on white (Caption is Light, and no lighter).

## 10. Look at the screenshot

Questions, not checks:

- **Cover the words.** Can you still tell the cards apart?
- **Squint.** Is there one dark place, one coloured place and one large text?
- **Follow a seam.** Does any gap run straight across the whole page? In an overview, one is enough.
- **Count forms.** Six cards should show at least four different insides.
- **Remove one.** If a card can go and nobody asks for it, it was filler.
- **Then the other widths and dark.** Does the hero still come first, and does every row still fill?
`;export{e as default};