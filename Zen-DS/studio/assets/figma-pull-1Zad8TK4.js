import{d as e,h as t,p as n,r,s as i}from"./trend-Ohh3DSr_.js";import{t as a}from"./preload-helper-B56ZZJhb.js";import{a as o,n as s,s as c,t as l}from"./paint-CpVbjWm_.js";import{i as u,m as d}from"./geometry-CyZURY0B.js";import{p as f}from"./palette-Ap_WnigB.js";import{i as p,l as m,n as h,t as g}from"./layer-meta-dumKcU5N.js";import{t as _}from"./responsive-props-CLpLK5T4.js";import{i as v}from"./instance-look-CuPBgHxW.js";import{r as y}from"./instance-paths-nu-NslAw.js";import{n as b}from"./grid-cells-v1hFEHgf.js";import{l as x}from"./doc-BMNflWUZ.js";import{B as S,C as ee,D as C,H as te,J as ne,K as re,N as ie,U as ae,W as oe,X as se,Z as w,at as ce,f as le,g as ue,i as de,it as fe,j as pe,k as me,l as he,q as ge,r as _e,rt as T,t as ve,tt as E,u as ye,v as be,w as xe,x as Se}from"./figma-image-DA9rqX73.js";import{r as Ce,t as we}from"./figma-gradient-Cz2lgCXN.js";var Te=new Set([`Heading`,...Object.values(e).flatMap(e=>[e.chooseDate,e.chooseDates])]);function Ee(e){let t=String(e??``);if(!t.includes(`/`))return t;let n=t.replace(/^\./,``).split(`/`).filter(Boolean);return n[0]===`Primitives`?n[n.length-1].replace(/-\d+$/,``):n[0]}function De(e,{part:t=0}={}){return`
// Zen Studio · figma-pull: reads frame ${JSON.stringify(e)} as JSON (read-only).
figma.skipInvisibleInstanceChildren = false;
const layerKey = ${Ee.toString()};
const variableName = async (id) => { if (!id) return null; const v = await figma.variables.getVariableByIdAsync(id); return v ? v.name : null; };
${ve}
${we}
// Figma's arrow (⇧L, and the push's arrow): a VECTOR of two vertices on one level, one straight segment, a NONE start
// and an arrow cap at its end (its copy of a drawn arrow, 2026-10-20). Read behind \`in\` (Figma throws on a property a
// node type lacks).
const arrowLineOf = (node) => {
  if (node.type !== "VECTOR" || !("vectorNetwork" in node)) return false;
  try {
    const net = node.vectorNetwork;
    if (!net || net.vertices.length !== 2 || net.segments.length !== 1 || (net.regions || []).length) return false;
    const [a, b] = net.vertices;
    const seg = net.segments[0];
    const straight = [seg.tangentStart, seg.tangentEnd].every((t) => !t || (Math.abs(t.x) < 0.01 && Math.abs(t.y) < 0.01));
    return straight && Math.abs(a.y - b.y) < 0.01 && b.x > a.x && (a.strokeCap || "NONE") === "NONE" && /ARROW/.test(b.strokeCap || "");
  } catch (e) { return false; }
};
const textStyles = new Map();
const textStyleOf = async (id) => { if (!textStyles.has(id)) textStyles.set(id, await figma.getStyleByIdAsync(id)); return textStyles.get(id); };
const fillVariable = async (fills) => { const paint = Array.isArray(fills) ? fills.find((fill) => fill.visible !== false) : null; return paint ? await variableName(paint.boundVariables && paint.boundVariables.color && paint.boundVariables.color.id) : null; };
const setOf = async (instance) => {
  const main = await instance.getMainComponentAsync();
  if (!main) return null;
  const set = main.parent && main.parent.type === "COMPONENT_SET" ? main.parent : main;
  return { id: set.id, name: set.name };
};
// A nested icon, Dock-Icon, Avatar, thumbnail or flag swapped for another component without an instance-swap property
// (a List-Item's leading Avatar → a file icon): Figma lists no override for it, so it is told from the layer it stands
// for in its owner's main component.
const SWAPPABLE = /^(icon|ic)-|^(Dock-Icon|Avatar\\/Single|Thumbnail|Flag)$/;
const swappedIn = async (child, owner) => {
  if ((child.componentPropertyReferences || {}).mainComponent || !child.id.startsWith(owner.id + ";")) return false;
  const local = child.id.slice(owner.id.length + 1);
  if (local.includes(";")) return false;
  const set = await setOf(child);
  if (!set || !SWAPPABLE.test(set.name)) return false;
  const main = await owner.getMainComponentAsync();
  const original = main ? main.findOne((n) => n.id === local) : null;
  return Boolean(original && original.type === "INSTANCE" && (await setOf(original))?.id !== set.id);
};
// A nested instance set to another variant of its set (a crumb's Item at Level Master where the primitive draws Sub):
// Figma lists no componentProperties override for it either, so it too is told from its owner's main component.
const ownLayers = new Map();
const variantIn = async (child, owner) => {
  if ((child.componentPropertyReferences || {}).mainComponent || !child.id.startsWith(owner.id + ";")) return false;
  const local = child.id.slice(owner.id.length + 1);
  if (local.includes(";")) return false;
  const main = await owner.getMainComponentAsync();
  if (!main) return false;
  if (!ownLayers.has(main.id)) ownLayers.set(main.id, new Map(main.findAll((n) => n.type === "INSTANCE").map((n) => [n.id, n])));
  const original = ownLayers.get(main.id).get(local);
  if (!original) return false;
  const [now, was] = [await child.getMainComponentAsync(), await original.getMainComponentAsync()];
  return Boolean(now && was && now.id !== was.id && now.parent && now.parent.type === "COMPONENT_SET" && now.parent.id === (was.parent && was.parent.id));
};
const propsOf = async (instance) => {
  const out = {};
  for (const [key, prop] of Object.entries(instance.componentProperties || {})) {
    const name = key.replace(/#[^#]*$/, "");
    if (prop.type === "INSTANCE_SWAP") { const swapped = await figma.getNodeByIdAsync(prop.value); out[name] = swapped ? swapped.name : String(prop.value); }
    else out[name] = prop.value;
  }
  return out;
};
// The first text a layer shows (a text inside a hidden layer shows nothing); \`name\`: the first so named.
const firstText = (node, name) => {
  for (const child of node.children || []) {
    if (!child.visible) continue;
    if (child.type === "TEXT" && (!name || child.name === name)) return child.characters;
    const inner = firstText(child, name);
    if (inner !== null) return inner;
  }
  return null;
};
// A composition of library components (Patterns/…, Header/…, the desktop AppShell pattern) is read inside, as a frame.
const COMPOSITION = /^(Patterns|Header|Templates?|Layouts?|Screens?)\\/|^Pattern\\/AppShell\\/Desktop$/;
// A Nav-Slot/Action: its layer name, the icon it draws (its first visible icon instance's component) and its dot.
const navActionOf = async (action) => {
  const props = await propsOf(action);
  let icon = null;
  for (const inner of action.findAll((n) => n.type === "INSTANCE" && n.visible)) {
    const main = await inner.getMainComponentAsync();
    if (main && /^(icon|ic)-/.test(main.name)) { icon = main.name; break; }
  }
  return { name: action.name, ...(icon ? { icon } : {}), ...(props["Noti-Dot"] === true ? { dot: true } : {}) };
};
// Top-Navigation/Mobile (figma-top-nav.mjs) by its layer names: the bar and large titles' texts, the leading action, each
// row's Trailing-Slot actions (both slots share that name) and what the Control-Slot holds.
const readTopNav = async (instance, set) => {
  const named = (name) => instance.findOne((n) => n.name === name);
  const texts = (node) => (node ? Object.fromEntries(node.findAll((n) => n.type === "TEXT" && n.visible).map((text) => [text.name, text.characters])) : {});
  const actionsIn = async (row) => {
    const slot = named(row) ? named(row).findOne((n) => n.type === "SLOT" && n.name === "Trailing-Slot") : null;
    const out = [];
    for (const child of (slot ? slot.children : []).filter((child) => child.visible && child.type === "INSTANCE")) out.push(await navActionOf(child));
    return out;
  };
  const bar = named("Top-Heading-Text"), large = named("Main-Heading-Text"), lead = named("Top-Leading");
  const leadAction = lead ? lead.findOne((n) => n.type === "INSTANCE" && n.name === "Action") : null;
  const controlSlot = instance.findOne((n) => n.type === "SLOT" && n.name === "Control-Slot");
  const control = [];
  for (const child of controlSlot ? controlSlot.children : []) { const read_ = await read(child); if (read_) control.push(read_); }
  const topNav = {
    bar: { props: bar ? await propsOf(bar) : {}, texts: texts(bar) },
    large: { props: large ? await propsOf(large) : {}, texts: texts(large) },
    leading: lead ? { props: await propsOf(lead), ...(leadAction ? { action: await navActionOf(leadAction) } : {}) } : null,
    barActions: await actionsIn("Navigator-bar"), titleActions: await actionsIn("Expand-Heading"), control,
  };
  return { type: "INSTANCE", id: instance.id, name: instance.name, set, props: await propsOf(instance), topNav };
};
// A chart (❖ Chart, figma-charts.mjs): its properties, whether its Heading shows (a chart on its own hides it) and the
// items its Segmented shows; its drawing is Figma's sample data, so its layers are not read.
const CHART_SET = /^Chart\\/(?!Chart-Card$)/;
const readChart = async (instance, set) => {
  const out = { type: "INSTANCE", id: instance.id, name: instance.name, set, props: await propsOf(instance) };
  const heading = instance.findOne((n) => n.type === "FRAME" && n.name === "Heading");
  if (heading && !heading.visible) out.headingHidden = true;
  const segmented = instance.findOne((n) => n.type === "INSTANCE" && n.name === "Segmented");
  const list = segmented && segmented.visible ? segmented.findOne((n) => n.type === "SLOT") : null;
  if (list) {
    out.ranges = [];
    for (const item of list.children) if (item.visible && item.type === "INSTANCE") out.ranges.push({ text: firstText(item), props: await propsOf(item) });
  }
  return out;
};
// A Metric-Card (figma-metric.mjs): its Type, texts, trends, Card and Hero button, in the shape figma-push writes.
${C}
// Action-Bar/Mobile (figma-push actionBarParts): its Type, its Actions' button count and direction, each Button's
// properties and words, by the paths the push writes (\`Actions/Button[i]\`, under \`prefix\` inside a pattern).
const readActionBarParts = async (bar, prefix) => {
  const at = (rest) => (prefix ? prefix + "/" + rest : rest);
  const nested = prefix ? [{ path: prefix, props: await propsOf(bar) }] : [];
  const actions = bar.findOne((n) => n.type === "INSTANCE" && layerKey(n.name) === "Actions");
  if (!actions) return nested;
  nested.push({ path: at("Actions"), props: await propsOf(actions) });
  const buttons = actions.findAll((n) => n.type === "INSTANCE" && n.visible && layerKey(n.name) === "Button");
  for (let i = 0; i < buttons.length; i++) nested.push({ path: at("Actions/Button[" + i + "]"), props: await propsOf(buttons[i]), text: firstText(buttons[i]) });
  return nested;
};
// Pattern/AppShell/Mobile (figma-push mobileShellNode) in the shape the push writes: its Top-Navigation (read as
// readTopNav reads one), Bottom-Navigation and its Nav-Items, Action-Bar parts, its own slots by the frames they sit in
// (\`within\`), a hidden slot and the band's paint as edits, its own fill.
const readMobileShell = async (instance, set) => {
  const out = { type: "INSTANCE", id: instance.id, name: instance.name, set, props: await propsOf(instance), nested: [], slots: [], edits: [] };
  const own = await fillVariable(instance.fills);
  if (own) out.fill = own;
  const trailOf = (layer) => { const trail = []; for (let up = layer.parent; up && up.id !== instance.id; up = up.parent) { if (up.type === "INSTANCE") return null; trail.unshift(up.name); } return trail; };
  for (const layer of instance.findAll((n) => n.type === "INSTANCE" && n.visible)) {
    const trail = trailOf(layer);
    if (!trail) continue;
    const key = layerKey(layer.name);
    const path = trail.concat([key]).join("/");
    if (key === "Top-Navigation") { const top = await readTopNav(layer, await setOf(layer)); out.nested.push({ path, set: top.set, props: top.props, topNav: top.topNav }); }
    else if (key === "Bottom-Navigation") {
      out.nested.push({ path, set: await setOf(layer), props: await propsOf(layer) });
      const items = layer.findOne((n) => n.type === "SLOT" && n.name === "Nav-Items");
      const children = [];
      for (const item of items ? items.children : []) { const read_ = await read(item); if (read_) children.push(read_); }
      if (items) out.slots.push({ name: "Nav-Items", within: [path], children });
    } else if (key === "Action-Bar") out.nested.push(...(await readActionBarParts(layer, path)));
  }
  for (const slot of instance.findAll((n) => n.type === "SLOT")) {
    const within = trailOf(slot);
    if (!within) continue;
    let hidden = !slot.visible;
    for (let up = slot.parent; up && up.id !== instance.id && !hidden; up = up.parent) hidden = !up.visible;
    if (hidden) { out.edits.push({ layer: within.concat([slot.name]), visible: false }); continue; }
    const children = [];
    for (const inner of slot.children) { const read_ = await read(inner); if (read_) children.push(placed(read_, inner, slot)); }
    out.slots.push({ name: slot.name, within, children });
  }
  for (const frame of instance.children.filter((n) => n.type === "FRAME" && (n.name === "Band" || n.name === "Stage"))) {
    const paint = await fillVariable(frame.fills);
    if (paint) out.edits.push({ layer: [frame.name], fill: paint });
  }
  return out;
};
const readInstance = async (instance) => {
  const set = await setOf(instance);
  if (set && set.name === "Pattern/AppShell/Mobile") return readMobileShell(instance, set);
  if (set && set.name === "Action-Bar/Mobile") return { type: "INSTANCE", id: instance.id, name: instance.name, set, props: await propsOf(instance), nested: await readActionBarParts(instance, "") };
  // Its variant values too (Patterns/Sidebar: the Sidebar's theme, density and shadow).
  if (set && COMPOSITION.test(set.name)) return { ...(await readFrame(instance)), type: "FRAME", composition: set.name, compositionProps: await propsOf(instance) };
  if (set && set.name === "Top-Navigation/Mobile") return readTopNav(instance, set);
  if (set && CHART_SET.test(set.name)) return readChart(instance, set);
  if (set && set.name === "Metric-Card") return readMetricCard(instance, set);
  // Chart/Chart-Card is a Card holding a chart: read as that Card.
  if (set && set.name === "Chart/Chart-Card") {
    const card = instance.findOne((n) => n.type === "INSTANCE" && n.name === "Card");
    if (card) return { ...(await readInstance(card)), id: instance.id, name: instance.name };
  }
  const out = { type: "INSTANCE", id: instance.id, name: instance.name, set, props: await propsOf(instance), text: firstText(instance), nested: [], slots: [] };
  // A chat message's text is its bubble's Message (its Avatar's initials come first).
  if (set && set.name === "Chat/Conversation/Bubble") out.text = firstText(instance, "Message");
  const changed = new Set((instance.overrides || []).filter((o) => o.overriddenFields.some((f) => f === "componentProperties" || f === "characters")).map((o) => o.id));
  // Avatars the push named after their person (a chat message's author, a read list's readers).
  const renamed = new Set((instance.overrides || []).filter((o) => o.overriddenFields.includes("name")).map((o) => o.id));
  // Ellipses whose arc the page changed (a Badge-Status ring's Progress: figma-property.mjs), by the instances they sit in.
  const arced = new Set((instance.overrides || []).filter((o) => o.overriddenFields.includes("arcData")).map((o) => o.id));
  const walk = async (node, trail, owner) => {
    for (const child of node.children || []) {
      if (!child.visible) continue;
      if (child.type === "ELLIPSE" && arced.has(child.id) && child.arcData) {
        out.arcs = out.arcs || [];
        out.arcs.push({ path: trail.join("/"), name: child.name, arc: { start: child.arcData.startingAngle, end: child.arcData.endingAngle, inner: child.arcData.innerRadius } });
      }
      // A slot of a nested instance (a chat bubble's Chat/Reaction/Status › Emoji-Items): its layers, by the instance it
      // sits in (figma-push writes it as \`within\`). Its layers are walked on as before.
      if (child.type === "SLOT" && trail.length && child.children && child.children.length) {
        const children = [];
        for (const inner of child.children) { const read_ = await read(inner); if (read_) children.push(read_); }
        out.innerSlots = out.innerSlots || [];
        out.innerSlots.push({ name: child.name, within: owner.name, children });
      }
      // The instance's own slot (Card › Content): its layers are the page's content, read as such.
      if (child.type === "SLOT" && !trail.length) {
        const children = [];
        for (const inner of child.children || []) { const read_ = await read(inner); if (read_) children.push(placed(read_, inner, child)); }
        const layout = await layoutOf(child);
        const slot = placed({ id: child.id, name: child.name, ...(layout ? { layout } : {}), children }, child, node);
        // Slots side by side in a frame of the instance (Dashboard/Header's Leading and Trailing): that frame's layout.
        if (node !== instance) {
          slot.parent = node.name;
          out.rows = out.rows || {};
          if (!(node.name in out.rows)) { out.rows[node.name] = await layoutOf(node); out.rowIds = out.rowIds || {}; out.rowIds[node.name] = node.id; }
        }
        out.slots.push(slot);
        continue;
      }
      // Its own texts (not a slot's, not a nested instance's): Dashboard/Header's Subheading count. A nested instance's
      // text the page changed (an input's value and help in its field primitives, a checkbox's label in its Content):
      // by its layer name, with the instance path it sits in. A Metric-Trend's shown Sub-Label always: its sample words
      // ("vs. last year") are words the code needs too.
      const subLabel = child.type === "TEXT" && child.name === "Sub-Label" && trail[trail.length - 1] === "Trend";
      if (child.type === "TEXT" && !trail.length) { out.texts = out.texts || []; out.texts.push({ name: child.name, characters: child.characters }); }
      else if (child.type === "TEXT" && (changed.has(child.id) || subLabel)) { out.texts = out.texts || []; out.texts.push({ name: child.name, characters: child.characters, path: trail.join("/") }); }
      const next = child.type === "INSTANCE" ? [...trail, layerKey(child.name)] : trail;
      const avatarNamed = child.type === "INSTANCE" && renamed.has(child.id) && (await setOf(child))?.name === "Avatar/Single";
      if (child.type === "INSTANCE" && (changed.has(child.id) || avatarNamed || (await swappedIn(child, owner)) || (await variantIn(child, owner)))) out.nested.push({ path: next.join("/"), set: await setOf(child), props: await propsOf(child), text: firstText(child) });
      await walk(child, next, child.type === "INSTANCE" ? child : owner);
    }
  };
  await walk(instance, [], instance);
  // Empty parts left out: an answer holds 20 KB. With slots, its layout (how they sit, for a set Zen has no component of).
  if (!out.nested.length) delete out.nested;
  if (!out.slots.length) delete out.slots;
  else { const layout = await layoutOf(instance); if (layout) out.layout = layout; }
  // An icon's size (an Icon, a FileIcon, a Flag): its width's size variable, else its width where it is not the component's.
  if (set && (/^(icon|ic)-/.test(set.name) || set.name === "Flag")) {
    // (A file icon keeps its aspect ratio: Figma binds its height only.)
    const bound = instance.boundVariables || {};
    const sizeVar = await variableName((bound.width || bound.height || {}).id);
    const main = await instance.getMainComponentAsync();
    if (sizeVar) out.sizeVar = sizeVar;
    else if (main && Math.round(main.width) !== Math.round(instance.width)) out.size = Math.round(instance.width);
  }
  // A Color-Selector swatch: the colour variable its own fill is bound to (the colour it offers).
  if (set && set.name === "Color-Selector") {
    const paint = (instance.fills || [])[0];
    const fill = await variableName(paint && paint.boundVariables && paint.boundVariables.color && paint.boundVariables.color.id);
    if (fill) out.fill = fill;
  }
  // A text-less instance (an icon button, Dashboard/Header's Action-Item): the icon it draws, by the icon's own name.
  if (out.text === null) {
    delete out.text;
    const glyph = instance.findOne((n) => n.type === "INSTANCE" && n.visible && /^(icon|ic)-/.test(n.name));
    if (glyph) out.icon = glyph.name;
  }
  // Resized to a fixed width of its own (not its main's): the code's width (Card, ListBox).
  const mainOf = await instance.getMainComponentAsync();
  if (instance.layoutSizingHorizontal === "FIXED" && mainOf && Math.round(mainOf.width) !== Math.round(instance.width)) out.fixedWidth = Math.round(instance.width);
  // The instance's own layer opacity and blend (Figma's Appearance), when not the defaults (instance-look.mjs).
  if (typeof instance.opacity === "number" && instance.opacity < 1) out.opacity = instance.opacity;
  if (typeof instance.blendMode === "string" && instance.blendMode !== "PASS_THROUGH") out.blendMode = instance.blendMode;
  return out;
};
// What the Zen plugin's Import from Studio left on a layer (shared plugin data "zenstudio"): its Studio key (the element
// id it draws), and on the frame the Studio page and the export it came from.
const studioData = (node, name) => { try { return node.getSharedPluginData("zenstudio", name) || null; } catch (e) { return null; } };
// Prototype interactions (Zen-DS figma-proto.mjs's shape): a destination frame is named by the Studio frame id the Zen
// plugin kept on it ("screen:…", "overlay:…"), else "figma:<id>"; layer: a nested layer of an instance.
const destinationFrames = new Map();
const destinationOf = async (id) => {
  if (!id) return null;
  if (!destinationFrames.has(id)) {
    const dest = await figma.getNodeByIdAsync(id);
    destinationFrames.set(id, (dest && studioData(dest, "frame")) || "figma:" + id);
  }
  return destinationFrames.get(id);
};
// Prototype variables (W-52 B4): every variable an action or a binding names, by id (the frame's \`variables\`, below).
const protoVarIds = new Set();
const protoVarName = async (id) => { if (!id) return null; protoVarIds.add(id); return variableName(id); };
// Figma's VariableData (a value, a variable, an expression) as figma-proto.mjs's Data.
const dataOf = async (data) => {
  if (!data) return null;
  const value = data.value;
  if (data.type === "VARIABLE_ALIAS" || (value && value.type === "VARIABLE_ALIAS")) {
    const name = await protoVarName(value && value.id);
    return name ? { type: "VARIABLE", name, resolvedType: data.resolvedType } : null;
  }
  if (data.type === "EXPRESSION" && value) {
    const args = [];
    for (const arg of value.expressionArguments || []) args.push(await dataOf(arg));
    return { type: "EXPRESSION", fn: value.expressionFunction, args, resolvedType: data.resolvedType };
  }
  return { type: data.type, value };
};
// One of a reaction's actions: Navigate / Open overlay with its transition, Close, Back, Set variable, Conditional with
// its blocks; any other by its type.
const actionOf = async (action) => {
  if (!action) return null;
  if (action.type === "CLOSE" || action.type === "BACK") return { action: action.type };
  if (action.type === "NODE" && (action.navigation === "NAVIGATE" || action.navigation === "OVERLAY")) {
    const entry = { action: action.navigation, to: await destinationOf(action.destinationId) };
    const t = action.transition;
    if (t) {
      const curve = t.easing && t.easing.easingFunctionCubicBezier;
      entry.transition = { type: t.type, duration: t.duration };
      if (t.direction) entry.transition.direction = t.direction;
      if (curve) entry.transition.easing = [curve.x1, curve.y1, curve.x2, curve.y2];
    }
    return entry;
  }
  if (action.type === "SET_VARIABLE") return { action: "SET_VARIABLE", variable: await protoVarName(action.variableId), value: await dataOf(action.variableValue) };
  if (action.type === "CONDITIONAL") {
    const blocks = [];
    for (const block of action.conditionalBlocks || []) {
      const actions = [];
      for (const inner of block.actions || []) { const read_ = await actionOf(inner); if (read_) actions.push(read_); }
      blocks.push(block.condition ? { condition: await dataOf(block.condition), actions } : { actions });
    }
    return { action: "CONDITIONAL", blocks };
  }
  return { action: action.type + (action.navigation ? ":" + action.navigation : "") };
};
// A reaction of one Navigate / Open overlay / Close / Back holds it; several actions, a Set variable or a Conditional
// come as \`actions\` (figma-proto.mjs).
const reactionsOf = async (node, layer) => {
  let list = [];
  try { list = node.reactions || []; } catch (e) { list = []; }
  const out = [];
  for (const reaction of list) {
    const trigger = reaction.trigger || {};
    const actions = [];
    for (const action of reaction.actions || (reaction.action ? [reaction.action] : [])) { const read_ = await actionOf(action); if (read_) actions.push(read_); }
    if (!actions.length) continue;
    const entry = { trigger: trigger.type || null };
    if (trigger.type === "AFTER_TIMEOUT") entry.timeout = trigger.timeout;
    if (actions.length === 1 && actions[0].action !== "SET_VARIABLE" && actions[0].action !== "CONDITIONAL") Object.assign(entry, actions[0]);
    else entry.actions = actions;
    if (layer) entry.layer = layer;
    out.push(entry);
  }
  return out;
};
// Its words, Visible or a component property bound to a prototype variable (figma-push varBind, the other way): a
// property by its name; the nested text that shows an instance's words (the Zen plugin binds it when no property does).
const varBindOf = async (node, out) => {
  const bind = {};
  let bound = {};
  try { bound = node.boundVariables || {}; } catch (e) { bound = {}; }
  if (node.type === "TEXT" && bound.characters) bind.text = await protoVarName(bound.characters.id);
  if (bound.visible) bind.visible = await protoVarName(bound.visible.id);
  if (node.type === "INSTANCE") {
    let props = {};
    try { props = node.componentProperties || {}; } catch (e) { props = {}; }
    for (const key of Object.keys(props)) {
      const alias = props[key].boundVariables && props[key].boundVariables.value;
      const name = alias ? await protoVarName(alias.id) : null;
      if (name) (bind.props = bind.props || {})[key.split("#")[0]] = name;
    }
    const text = !bind.props && typeof out.text === "string" ? node.findOne((layer) => layer.type === "TEXT" && layer.characters === out.text && Boolean(layer.boundVariables && layer.boundVariables.characters)) : null;
    if (text) bind.text = await protoVarName(text.boundVariables.characters.id);
  }
  for (const key of Object.keys(bind)) if (!bind[key]) delete bind[key];
  return Object.keys(bind).length ? bind : null;
};
const visibleBound = (node) => { try { return Boolean(node.boundVariables && node.boundVariables.visible); } catch (e) { return false; } };
// The variables the frame names, at their collection's default mode, and every other variable of a collection the
// Zen plugin made for a Studio page ("Prototype \\u00b7 <page>"), in its order: the page's \`vars\`.
const protoVariablesOf = async () => {
  const variables = [];
  for (const id of protoVarIds) { const variable = await figma.variables.getVariableByIdAsync(id); if (variable) variables.push(variable); }
  const collections = new Map();
  for (const variable of variables) {
    if (collections.has(variable.variableCollectionId)) continue;
    let collection = null;
    try { collection = await figma.variables.getVariableCollectionByIdAsync(variable.variableCollectionId); } catch (e) { collection = null; }
    collections.set(variable.variableCollectionId, collection);
  }
  const list = [];
  const seen = new Set();
  const add = (variable, collection) => {
    if (!variable || seen.has(variable.id)) return;
    seen.add(variable.id);
    const modeId = collection ? collection.defaultModeId : Object.keys(variable.valuesByMode || {})[0];
    const value = (variable.valuesByMode || {})[modeId];
    const entry = { name: variable.name, type: variable.resolvedType };
    if (value !== undefined && (typeof value !== "object" || value === null)) entry.value = value;
    else if (value && value.type === "VARIABLE_ALIAS") entry.alias = true;
    if (collection && collection.modes.length > 1) entry.modes = collection.modes.length;
    list.push(entry);
  };
  for (const [collectionId, collection] of collections) {
    if (collection && String(collection.name).indexOf("Prototype \\u00b7 ") === 0) {
      for (const id of collection.variableIds || []) add(await figma.variables.getVariableByIdAsync(id), collection);
    } else for (const variable of variables) if (variable.variableCollectionId === collectionId) add(variable, collection);
  }
  const first = collections.values().next().value;
  return list.length ? { collection: first ? first.name : null, vars: list } : null;
};
const ROOT_ID = ${JSON.stringify(e)};
// The Studio page the frame read was imported as (set once the frame is found, below).
let READ_PAGE = null;
// A component of the page itself (a main or set inside the frame read): its Studio id (the Zen plugin keeps it), else
// its Figma id. A library component, or one elsewhere in the file: null.
const pageOwn = (component) => { for (let at = component; at; at = at.parent) if (at.id === ROOT_ID) return studioData(component, "local") || component.id; return null; };
const ownerOf = (main) => (main && main.parent && main.parent.type === "COMPONENT_SET" ? main.parent : main);
// Another Studio page's component (Zen Studio's project components): a main the Zen plugin marked with its page and id,
// outside the frame read (in its own page's frame, or the holder frame it waits in). { page, local }, else null.
const studioPageOf = (node) => { for (let at = node; at && at.type !== "PAGE" && at.type !== "DOCUMENT"; at = at.parent) { const page = studioData(at, "page") || studioData(at, "components-of"); if (page) return page; } return null; };
const projectOwn = (component) => {
  if (!component || pageOwn(component)) return null;
  const local = studioData(component, "local");
  const page = local ? studioPageOf(component) : null;
  return local && page && page !== READ_PAGE ? { page, local } : null;
};
// A Zen component's instance (the library's, not one of the page's own components, nor another Studio page's).
const zenInstance = async (node) => { if (node.type !== "INSTANCE") return false; const owner = ownerOf(await node.getMainComponentAsync()); return !pageOwn(owner) && !projectOwn(owner); };
// A swap's component: the page's own (its id) or another by name (an icon).
const swapName = async (id) => {
  const component = typeof id === "string" ? await figma.getNodeByIdAsync(id) : null;
  return component ? pageOwn(ownerOf(component)) || component.name : id;
};
// An instance's variant and its text, boolean and swap values (its component properties).
const instanceValues = async (node) => {
  const variant = {};
  const props = {};
  for (const [key, entry] of Object.entries(node.componentProperties || {})) {
    const name = key.split("#")[0];
    if (entry.type === "VARIANT") variant[name] = entry.value;
    else if (entry.type === "INSTANCE_SWAP") props[name] = await swapName(entry.value);
    else if (entry.type === "TEXT" || entry.type === "BOOLEAN") props[name] = entry.value;
  }
  return { variant, props };
};
// A layer's child indices from an instance (figma-push layerOverrides' "at": an instance's layers mirror its main's).
// By id: a layer findAll gave inside an instance is not the same object as its parent's child (indexOf: -1, 2026-10-20).
const indexPath = (layer, top) => {
  const at = [];
  for (let at_ = layer; at_ && at_.id !== top.id; at_ = at_.parent) {
    const index = at_.parent ? at_.parent.children.findIndex((child) => child.id === at_.id) : -1;
    if (index < 0) return null;
    at.unshift(index);
  }
  return at;
};
const plainJson = (value) => JSON.stringify(value, (key, entry) => (key === "id" || key === "key" ? undefined : entry));
// An instance of the page's own main or set (figma-push Use): its variant and values; its overrides of its main's
// layers (instance.overrides: words, visibility, colour) by child indices, and the values a nested instance of the
// page's own components has that its counterpart in the main has not (Figma lists no override for a nested instance
// switched to another variant, checked 2026-10-20); what it puts in its main's slots, when that differs from its main's
// own content.
// An instance of another Studio page's component: its page and id, its variant and property values (its changes to the
// main's layers are left to that page's main).
const readProjectInstance = async (node, owner) => {
  const own = await instanceValues(node);
  const of = projectOwn(owner);
  return { type: "INSTANCE", id: node.id, name: node.name, local: of.local, page: of.page, ...(Object.keys(own.variant).length ? { variant: own.variant } : {}), ...(Object.keys(own.props).length ? { props: own.props } : {}) };
};
const readLocalInstance = async (node, owner) => {
  const out = { type: "INSTANCE", id: node.id, name: node.name, local: pageOwn(owner) };
  const own = await instanceValues(node);
  if (Object.keys(own.variant).length) out.variant = own.variant;
  if (Object.keys(own.props).length) out.props = own.props;
  const overrides = [];
  let changed = [];
  try { changed = ("overrides" in node && node.overrides) || []; } catch (e) { changed = []; }
  for (const entry of changed) {
    if (entry.id === node.id) continue;
    const layer = await figma.getNodeByIdAsync(entry.id);
    if (!layer) continue;
    // A layer in a slot is the instance's own content (below), not an override of its main; a layer inside a Zen
    // component is read with that component (below).
    let inSlot = layer.type === "SLOT";
    for (let up = layer.parent; up && up.id !== node.id && !inSlot; up = up.parent) inSlot = up.type === "SLOT" || await zenInstance(up);
    if (inSlot) continue;
    const at = indexPath(layer, node);
    if (!at) continue;
    const fields = entry.overriddenFields || [];
    const change = { at };
    if (fields.includes("characters") && layer.type === "TEXT") change.characters = layer.characters;
    if (fields.includes("visible")) change.visible = layer.visible;
    if (fields.includes("fills") && "fills" in layer && Array.isArray(layer.fills)) {
      const paint = layer.fills.find((fill) => fill.visible !== false);
      const name = paint ? await variableName(paint.boundVariables && paint.boundVariables.color && paint.boundVariables.color.id) : null;
      if (name) change.fill = name;
    }
    if (Object.keys(change).length > 1) overrides.push(change);
  }
  const main = await node.getMainComponentAsync();
  // The main's layer at the same child indices (an instance's layers mirror its main's).
  const counterpart = (at) => { let theirs = main; for (const index of at) theirs = theirs && "children" in theirs ? theirs.children[index] : null; return theirs; };
  for (const layer of node.findAll((each) => each.type === "INSTANCE")) {
    // Not a slot's content (the instance's own layers, below); a nested instance inside a nested one counts (Chip/Icon).
    let inSlot = false;
    for (let up = layer.parent; up && up.id !== node.id && !inSlot; up = up.parent) inSlot = up.type === "SLOT";
    if (inSlot || !pageOwn(ownerOf(await layer.getMainComponentAsync()))) continue;
    const at = indexPath(layer, node);
    const theirs = at ? counterpart(at) : null;
    if (!theirs || theirs.type !== "INSTANCE") continue;
    const mine = await instanceValues(layer);
    const base = await instanceValues(theirs);
    const differ = (values, from) => Object.fromEntries(Object.entries(values).filter(([name, value]) => from[name] !== value));
    const variant = differ(mine.variant, base.variant);
    const props = differ(mine.props, base.props);
    if (!Object.keys(variant).length && !Object.keys(props).length) continue;
    let change = overrides.find((each) => each.at.join(".") === at.join("."));
    if (!change) { change = { at }; overrides.push(change); }
    if (Object.keys(variant).length) change.variant = variant;
    if (Object.keys(props).length) change.props = props;
  }
  // A Zen component in the main (a Button, a Card): the properties this instance gives it that its main's does not
  // have, its label, and its own nested instances (figma-push layerOverrides props / text / nested; nested as
  // readInstance reads a placed one's).
  const touched = new Set(changed.filter((entry) => (entry.overriddenFields || []).some((field) => field === "componentProperties" || field === "characters")).map((entry) => entry.id));
  // Its own texts (not a nested instance's) this instance changed.
  const ownTextTouched = (instance) => { const seen = (parent) => (parent.children || []).some((child) => (child.type === "TEXT" && touched.has(child.id)) || (child.type !== "INSTANCE" && seen(child))); return seen(instance); };
  for (const layer of node.findAll((each) => each.type === "INSTANCE")) {
    if (!(await zenInstance(layer))) continue;
    let skip = false;
    for (let up = layer.parent; up && up.id !== node.id && !skip; up = up.parent) skip = up.type === "SLOT" || await zenInstance(up);
    if (skip) continue;
    const at = indexPath(layer, node);
    const theirs = at ? counterpart(at) : null;
    if (!theirs || theirs.type !== "INSTANCE") continue;
    const change = {};
    if (touched.has(layer.id)) {
      const mine = await propsOf(layer);
      const base = await propsOf(theirs);
      const differ = Object.fromEntries(Object.entries(mine).filter(([name, value]) => base[name] !== value));
      if (Object.keys(differ).length) change.props = differ;
    }
    if (ownTextTouched(layer)) change.text = firstText(layer);
    // Its nested instances this instance changed: only the properties that differ from the same layer in the main's
    // (a Pagination's Next keeps its own size and icon; the instance's change is its level).
    const nested = [];
    const walk = async (parent, mirror, trail) => {
      const kids = parent.children || [];
      for (let index = 0; index < kids.length; index++) {
        const child = kids[index];
        if (!child.visible || child.type === "SLOT") continue;
        const twin = mirror && "children" in mirror ? mirror.children[index] || null : null;
        const next = child.type === "INSTANCE" ? trail.concat([layerKey(child.name)]) : trail;
        if (child.type === "INSTANCE" && (touched.has(child.id) || ownTextTouched(child))) {
          const mine = await propsOf(child);
          const base = twin && twin.type === "INSTANCE" ? await propsOf(twin) : {};
          const props = Object.fromEntries(Object.entries(mine).filter(([name, value]) => base[name] !== value));
          nested.push({ path: next.join("/"), set: await setOf(child), props, ...(ownTextTouched(child) ? { text: firstText(child) } : {}) });
        }
        await walk(child, twin, next);
      }
    };
    await walk(layer, theirs, []);
    if (nested.length) change.nested = nested;
    if (!Object.keys(change).length) continue;
    const known = overrides.find((each) => each.at.join(".") === at.join("."));
    if (known) Object.assign(known, change);
    else overrides.push(Object.assign({ at }, change));
  }
  if (overrides.length) out.layerOverrides = overrides;
  const slots = [];
  for (const slot of node.findAll((layer) => layer.type === "SLOT")) {
    const at = indexPath(slot, node) || [];
    let theirs = main;
    for (const index of at) theirs = theirs && "children" in theirs ? theirs.children[index] : null;
    const children = (await Promise.all(slot.children.map(read))).filter(Boolean);
    const defaults = theirs && "children" in theirs ? (await Promise.all(theirs.children.map(read))).filter(Boolean) : [];
    if (plainJson(children) !== plainJson(defaults)) slots.push({ name: slot.name, children });
  }
  if (slots.length) out.slots = slots;
  return out;
};
const read = async (node) => {
  const out = await readLayer(node);
  const key = out ? studioData(node, "key") : null;
  if (key) out.key = key;
  // An instance the Zen plugin named (figma-push nameGiven): the person's name, or a name changed in Figma since, is its
  // layer's name; the one the import wrote otherwise is its component's or its content.
  const wrote = key && out.type === "INSTANCE" ? studioData(node, "name") : null;
  if (wrote) out.nameGiven = node.name !== wrote || studioData(node, "given") === "1";
  // A layer bound to its main's component property: the property's name by field (figma-push propRefs).
  let refs = null;
  try { refs = out ? node.componentPropertyReferences : null; } catch (e) { refs = null; }
  if (refs && Object.keys(refs).length) out.propRefs = Object.fromEntries(Object.entries(refs).map(([field, key]) => [field, String(key).split("#")[0]]));
  // Its Prototype interactions, and an instance's on its own layers (a Dialog's Primary button), by their path.
  const reactions = out ? await reactionsOf(node) : [];
  if (out && node.type === "INSTANCE") {
    for (const inner of node.findAll((layer) => { try { return (layer.reactions || []).length > 0; } catch (e) { return false; } })) {
      const names = [];
      for (let at = inner; at && at !== node; at = at.parent) names.unshift(at.name);
      reactions.push(...(await reactionsOf(inner, names.join("/"))));
    }
  }
  if (reactions.length) out.reactions = reactions;
  const bind = out ? await varBindOf(node, out) : null;
  if (bind) out.varBind = bind;
  return out;
};
// A closed Sidebar group's rows: hidden Menu-Item Level=Child rows (figma-push sidebarSubRows).
const closedSubRow = async (node) => {
  if (node.type !== "INSTANCE") return false;
  const set = await setOf(node);
  return Boolean(set && set.name === "Primitives/Side-Bar/Menu-Item/Master" && (await propsOf(node)).Level === "Child");
};
const readLayer = async (node) => {
  // Hidden layers are not read, but a closed group's rows are, marked hidden (a Sidebar row's nested rows), and a layer
  // whose Visible is bound to a prototype variable (shown when it turns on).
  if (!node.visible && !visibleBound(node)) return (await closedSubRow(node)) ? { ...(await readInstance(node)), hidden: true } : null;
  if (node.type === "TEXT") {
    // Words with styles of their own (Figma's mixed styles): the layer's style and colour are its longest segment's,
    // the words that differ come as segments (Studio text-runs.mjs writes them as TextRun).
    const parts = node.characters.length ? node.getStyledTextSegments(["fontName", "textDecoration", "fills", "textStyleId"]) : [];
    const longest = parts.reduce((best, part) => (!best || part.end - part.start > best.end - best.start ? part : best), null);
    const styleId = typeof node.textStyleId === "string" ? node.textStyleId : longest ? longest.textStyleId : "";
    const style = typeof styleId === "string" && styleId ? await textStyleOf(styleId) : null;
    // The layer's name only when it is not its text (Figma names a text layer after its words).
    const align = node.textAlignHorizontal && node.textAlignHorizontal !== "LEFT" ? { align: node.textAlignHorizontal } : {};
    // Numbers: Tabular (Text tabularNumbers; a plugin can read it, not set it).
    const tabular = node.openTypeFeatures && node.openTypeFeatures.TNUM === true ? { tabular: true } : {};
    // Its colour: the Color/Content variable its fill is bound to (Text tone).
    const fill = await fillVariable(Array.isArray(node.fills) ? node.fills : longest ? longest.fills : null);
    const segments = [];
    for (const part of parts.length > 1 ? parts : []) {
      const own = typeof part.textStyleId === "string" && part.textStyleId ? await textStyleOf(part.textStyleId) : null;
      const font = part.fontName && part.fontName.style ? part.fontName.style : "";
      const styleFont = own && own.fontName && own.fontName.style ? own.fontName.style : style && !own && style.fontName ? style.fontName.style : "";
      const segment = { start: part.start, end: part.end };
      if (own && (!style || own.name !== style.name)) segment.textStyle = own.name;
      // A word made bold or italic with its font (Figma's ⌘B / ⌘I) rather than with a text style.
      if (/bold|black|heavy/i.test(font) && !/bold|black|heavy/i.test(styleFont)) segment.bold = true;
      if (/italic|oblique/i.test(font) && !/italic|oblique/i.test(styleFont)) segment.italic = true;
      if (part.textDecoration && part.textDecoration !== "NONE") segment.decoration = part.textDecoration;
      const partFill = await fillVariable(part.fills);
      if (partFill && partFill !== fill) segment.fill = partFill;
      if (Object.keys(segment).length > 2) segments.push(segment);
    }
    return { type: "TEXT", id: node.id, ...(node.name === node.characters ? {} : { name: node.name }), characters: node.characters, textStyle: style ? style.name : null, ...align, ...tabular, ...(fill ? { fill } : {}), ...(segments.length ? { segments } : {}) };
  }
  if (node.type === "INSTANCE") {
    const owner = ownerOf(await node.getMainComponentAsync());
    if (owner && pageOwn(owner)) return readLocalInstance(node, owner);
    if (owner && projectOwn(owner)) return readProjectInstance(node, owner);
    return readInstance(node);
  }
  return readFrame(node);
};
// Its auto layout without the values at Figma's defaults (none: null).
const layoutOf = async (node) => {
  if (!("layoutMode" in node) || node.layoutMode === "NONE") return null;
  const bound = node.boundVariables || {};
  const layout = { mode: node.layoutMode };
  // A grid's gap is its column gap (Figma keeps itemSpacing for stacks).
  const grid = node.layoutMode === "GRID";
  const gap = grid ? node.gridColumnGap : node.itemSpacing;
  if (gap) layout.gap = gap;
  const gapVar = await variableName(((grid ? bound.gridColumnGap : bound.itemSpacing) || {}).id);
  if (gapVar) layout.gapVar = gapVar;
  const padding = [node.paddingTop, node.paddingRight, node.paddingBottom, node.paddingLeft];
  if (padding.some(Boolean)) layout.padding = padding;
  const paddingVar = await variableName((bound.paddingTop || bound.paddingLeft || {}).id);
  if (paddingVar) layout.paddingVar = paddingVar;
  if (node.primaryAxisAlignItems !== "MIN") layout.primary = node.primaryAxisAlignItems;
  if (node.counterAxisAlignItems !== "MIN") layout.counter = node.counterAxisAlignItems;
  if (node.layoutWrap === "WRAP") layout.wrap = true;
  if (node.layoutMode === "GRID") layout.grid = { columns: node.gridColumnCount, rows: node.gridRowCount, rowGap: node.gridRowGap, columnGap: node.gridColumnGap };
  return layout;
};
// A drawing (vector, shape) by its type and name only: the page has no layer for it.
const DRAWING = new Set(["VECTOR", "RECTANGLE", "ELLIPSE", "LINE", "STAR", "POLYGON", "BOOLEAN_OPERATION"]);
// Figma's shape nodes a Zen Shape draws (src/components/Shape); a VECTOR is Shape type="vector" (F9).
const SHAPE_READ = new Set(["RECTANGLE", "ELLIPSE", "LINE", "STAR", "POLYGON", "VECTOR", "BOOLEAN_OPERATION"]);
// A child that fills its auto-layout parent on an axis (Figma's Fill container), or one placed outside the auto layout
// (Ignore auto layout): its constraints and its box in the parent's.
// Figma's mask (isMask, Use as mask): the layer masks the ones above it in its parent (Zen Box mask, its first layer).
const maskOf = (out, child) => {
  if ("isMask" in child && child.isMask === true) out.isMask = true;
  return out;
};
const placed = (out, child, parent) => {
  // A GROUP has no constraints (Figma throws on reading them): its edges are its layers', read as left / top.
  const constraints = "constraints" in child ? child.constraints : { horizontal: "MIN", vertical: "MIN" };
  if (!("layoutMode" in parent) || parent.layoutMode === "NONE") {
    // A shape or a group in a frame without auto layout keeps its X / Y (a Zen Shape or Box group in a free frame: px
    // insets); a group's layers keep theirs inside it (Figma writes them in the group's parent's space).
    const inGroup = parent.type === "GROUP" || parent.type === "BOOLEAN_OPERATION";
    const w = out.shape ? out.shape.w : Math.round(child.width * 100) / 100;
    const h = out.shape ? out.shape.h : Math.round(child.height * 100) / 100;
    // Every layer of a frame without auto layout (Figma's free frame: shapes, frames, texts, instances) keeps its X / Y.
    if ("layoutMode" in parent || inGroup) out.absolute = { x: Math.round((child.x - (inGroup ? parent.x : 0)) * 100) / 100, y: Math.round((child.y - (inGroup ? parent.y : 0)) * 100) / 100, w, h, pw: Math.round(parent.width), ph: Math.round(parent.height), cx: constraints.horizontal, cy: constraints.vertical, free: true };
    return out;
  }
  // A grid cell keeps its minimum width (figma-push: columns that fit, counted for the page's width).
  const own = (key) => (key in child ? child[key] : undefined);
  if (parent.layoutMode === "GRID") {
    if (own("minWidth")) out.minW = child.minWidth;
    return out;
  }
  if (own("layoutPositioning") === "ABSOLUTE") {
    // X / Y to the hundredth: a vector sits where its path starts (Figma moves it there, often between pixels).
    out.absolute = { x: Math.round(child.x * 100) / 100, y: Math.round(child.y * 100) / 100, w: Math.round(child.width), h: Math.round(child.height), pw: Math.round(parent.width), ph: Math.round(parent.height), cx: constraints.horizontal, cy: constraints.vertical };
    return out;
  }
  if (own("layoutSizingHorizontal") === "FILL") out.fillW = true;
  if (own("layoutSizingVertical") === "FILL") out.fillH = true;
  if (own("minWidth")) out.minW = child.minWidth;
  if (own("maxWidth")) out.maxW = child.maxWidth;
  if (own("maxHeight")) out.maxH = child.maxHeight;
  return out;
};
// A frame of the Table's rows (Primitives/Table/Data-Row instances, Figma's Table): one table, cell by cell. A row of
// Table/Cell/Header cells is the header; each other cell gives its content primitive (Text-Cell, Badge-Cell…), its texts,
// its width (or Fill) and alignment, and the Zen instances it draws (a Badge, a Dock-Icon, with the text in each).
const readTable = async (node, rows, root) => {
  const out = { type: "TABLE", id: node.id, name: node.name, ...frameOf(node, root), header: null, rows: [] };
  for (const row of rows) {
    const slot = row.findOne((n) => n.type === "SLOT");
    const cells = [];
    let header = false;
    for (const cell of (slot ? slot.children : []).filter((child) => child.visible)) {
      const set = await setOf(cell);
      const props = await propsOf(cell);
      const base = { id: cell.id, w: Math.round(cell.width), ...(cell.layoutSizingHorizontal === "FILL" ? { fill: true } : {}), ...(props.Align && props.Align !== "Left" ? { align: props.Align } : {}) };
      if (set && set.name.endsWith("Table/Cell/Header")) {
        header = true;
        const named = Object.entries(props).find(([key, value]) => key.endsWith("Label") && typeof value === "string");
        const swap = Object.entries(props).find(([key]) => key.endsWith("-Src"));
        // Its Sort glyph shows the sorted column's direction (figma-push: arrow up / down; ↕ elsewhere).
        const glyph = props.Type === "Sort" ? cell.findOne((n) => n.type === "INSTANCE" && n.name === "Icon") : null;
        const glyphName = glyph ? (await setOf(glyph))?.name ?? "" : "";
        const sorted = /arrow-up/.test(glyphName) ? "asc" : /arrow-down/.test(glyphName) ? "desc" : null;
        cells.push({ ...base, label: props.Label === false ? "" : named ? named[1] : firstText(cell) || "", ...(props.Type === "Sort" ? { sort: true } : {}), ...(sorted ? { sorted } : {}), ...(props.Type === "Checkbox" ? { checkbox: true } : {}), ...(props.Icon === true && swap ? { icon: swap[1] } : {}) });
        continue;
      }
      // A project component's instance in the Content slot (one per value, figma-push tableNode): the layer itself.
      const content = cell.findOne((n) => n.type === "SLOT");
      const held = content ? content.children.find((child) => child.visible) : null;
      const heldOwner = held && held.type === "INSTANCE" ? ownerOf(await held.getMainComponentAsync()) : null;
      if (heldOwner && (pageOwn(heldOwner) || projectOwn(heldOwner))) {
        const layer = pageOwn(heldOwner) ? await readLocalInstance(held, heldOwner) : await readProjectInstance(held, heldOwner);
        cells.push({ ...base, kind: null, props: {}, layer, ...(props["Open-Button"] === true ? { open: true } : {}), texts: held.findAll((t) => t.type === "TEXT" && t.visible).map((t) => t.characters) });
        continue;
      }
      let kind = null;
      let kindProps = {};
      let kindName = null;
      const parts = [];
      for (const inner of cell.findAll((n) => n.type === "INSTANCE" && n.visible)) {
        const innerSet = await setOf(inner);
        if (!innerSet || (/^(icon|ic)-/.test(innerSet.name) && innerSet.name !== "icon-media-file")) continue;
        if (innerSet.name.startsWith("Primitives/Table/Cell/")) { if (!kind) { kind = innerSet.name.split("/").pop(); kindProps = await propsOf(inner); kindName = inner.name; } continue; }
        const text = firstText(inner);
        parts.push({ id: inner.id, set: innerSet, props: await propsOf(inner), ...(text !== null ? { text } : {}) });
      }
      // A Text-Cell named Date-Cell holds a date column's day (figma-push tableNode).
      cells.push({ ...base, kind, props: kindProps, ...(kindName === "Date-Cell" ? { date: true } : {}), ...(props["Open-Button"] === true ? { open: true } : {}), texts: cell.findAll((t) => t.type === "TEXT" && t.visible).map((t) => t.characters), ...(parts.length ? { parts } : {}) });
    }
    if (header && !out.header) out.header = cells;
    else out.rows.push({ id: row.id, cells });
  }
  return out;
};
// A frame of row frames whose first row is Table/Cell/Header cells and the others Table/Sheet/Cell cells (Figma
// Table/Sheet, figma-push sheetTableNode): one SheetTable. Each cell gives its width (or Fill) and its content: a
// Text-Cell (its label, Bold), a Code (its text) or a Keys frame (its Key chips and the separators between them).
const sheetSetNames = async (row) => {
  const names = [];
  for (const child of (row.children || []).filter((n) => n.visible)) names.push(child.type === "INSTANCE" ? ((await setOf(child)) || {}).name || "" : "");
  return names;
};
const isSheet = async (rows) => {
  if (rows.length < 2 || !rows.every((row) => row.type === "FRAME")) return false;
  const head = await sheetSetNames(rows[0]);
  if (!head.length || !head.every((name) => name === "Table/Cell/Header")) return false;
  for (const row of rows.slice(1)) {
    const names = await sheetSetNames(row);
    if (!names.length || !names.every((name) => name === "Table/Sheet/Cell")) return false;
  }
  return true;
};
const readSheet = async (node, rows, root) => {
  const out = { type: "SHEET", id: node.id, name: node.name, ...frameOf(node, root), header: [], rows: [] };
  const sizeOf = (cell) => ({ w: Math.round(cell.width), ...(cell.layoutSizingHorizontal === "FILL" ? { fill: true } : {}) });
  for (const cell of rows[0].children.filter((n) => n.visible)) {
    const props = await propsOf(cell);
    const named = Object.entries(props).find(([key, value]) => key.endsWith("Label") && typeof value === "string");
    out.header.push({ id: cell.id, ...sizeOf(cell), label: props.Label === false ? "" : named ? named[1] : firstText(cell) || "" });
  }
  for (const row of rows.slice(1)) {
    const cells = [];
    for (const cell of row.children.filter((n) => n.visible)) {
      const slot = cell.findOne((n) => n.type === "SLOT");
      const first = slot ? slot.children.find((n) => n.visible) : null;
      const read_ = { id: cell.id, ...sizeOf(cell), kind: "text", text: "" };
      if (first && first.type === "FRAME") {
        // Keys: each chip's Key and each separator, in order ("Tab / Shift + Tab").
        const parts = [];
        for (const part of first.children.filter((n) => n.visible)) {
          if (part.type === "TEXT") { parts.push(part.characters); continue; }
          if (part.type !== "INSTANCE") continue;
          const props = await propsOf(part);
          parts.push(typeof props.Key === "string" ? props.Key : firstText(part) || "");
        }
        Object.assign(read_, { kind: "keys", text: parts.join(" ") });
      } else if (first && first.type === "INSTANCE") {
        const set = (await setOf(first)) || {};
        const props = await propsOf(first);
        if (set.name === ".Primitives/Table/Sheet/Code") Object.assign(read_, { kind: "code", text: typeof props.Code === "string" ? props.Code : firstText(first) || "" });
        else Object.assign(read_, { text: firstText(first, "Label") || firstText(first) || "", ...(props.Bold === "Yes" ? { bold: true } : {}) });
      }
      cells.push(read_);
    }
    out.rows.push({ id: row.id, cells });
  }
  return out;
};
// The frame read: its file (a pulled page remembers where it came from) and its size (the page's device).
const frameOf = (node, root) => {
  if (!root) return {};
  const studio = Object.fromEntries(["key", "page", "version"].map((name) => [name, studioData(node, name)]).filter(([, value]) => value));
  return { ...(typeof figma.fileKey === "string" ? { file: figma.fileKey } : {}), width: Math.round(node.width), height: Math.round(node.height), ...studio };
};
const readFrame = async (node, root = false) => {
  // A property this node type has, else undefined: Figma throws on reading one it lacks (pointCount on a VECTOR,
  // clipsContent on a GROUP; the live Zen file 2026-10-19), where the mock returned undefined.
  const own = (key) => (key in node ? node[key] : undefined);
  // Figma's own shapes come back as Zen Shapes (figma-push shapeNode, the other way): size, colour variables, arc,
  // count, ratio, corner variable, rotation, opacity. Vectors and boolean groups stay drawings.
  if (SHAPE_READ.has(node.type)) {
    const solid = (paints) => (Array.isArray(paints) ? paints.find((paint) => paint.visible !== false && paint.type === "SOLID") : null) || null;
    const fillPaint = solid(node.fills);
    const strokePaint = solid(node.strokes);
    const boundId = (paint) => (paint && paint.boundVariables && paint.boundVariables.color ? paint.boundVariables.color.id : null);
    const radiusBinding = node.boundVariables && node.boundVariables.topLeftRadius ? node.boundVariables.topLeftRadius.id : null;
    // A mirrored shape (Zen flip, ⇧H): Figma reports it as turned 180°; its transform says mirror and the real turn
    // (as a frame's below; the live Zen file 2026-10-19 read a flipped Star back as rotation -180).
    const m = node.relativeTransform;
    const mirrored = Boolean(m) && m[0][0] * m[1][1] - m[0][1] * m[1][0] < 0;
    const turn = mirrored ? Math.round((Math.atan2(m[1][0], -m[0][0]) * 180) / Math.PI * 100) / 100 : Math.round((node.rotation || 0) * 100) / 100;
    const read_ = { type: node.type, name: node.name, shape: {
      w: Math.round(node.width * 100) / 100, h: Math.round(node.height * 100) / 100,
      fill: fillPaint ? (await variableName(boundId(fillPaint))) || "unbound" : null,
      stroke: strokePaint ? (await variableName(boundId(strokePaint))) || "unbound" : null,
      strokeWeight: typeof own("strokeWeight") === "number" ? node.strokeWeight : 1, strokeAlign: own("strokeAlign"), cap: typeof own("strokeCap") === "string" ? node.strokeCap : null, arrowLine: arrowLineOf(node),
      arc: node.type === "ELLIPSE" ? node.arcData : null, pointCount: own("pointCount"), innerRadius: own("innerRadius"),
      radius: typeof own("cornerRadius") === "number" ? node.cornerRadius : null, radiusVar: await variableName(radiusBinding),
      // Corner smoothing (0–1), when set.
      ...(typeof own("cornerSmoothing") === "number" && node.cornerSmoothing > 0 ? { smoothing: node.cornerSmoothing } : {}),
      rotation: turn, ...(mirrored ? { flip: "horizontal" } : {}), opacity: node.opacity, imageFill: readImageFill(node), gradientFill: await readGradientFill(node),
      // Its layer blend (Appearance › blend mode): Normal is a shape's default.
      ...("blendMode" in node && typeof node.blendMode === "string" && node.blendMode !== "NORMAL" ? { blendMode: node.blendMode } : {}),
      // A vector's own paths; a boolean group's result (its fill geometry: Figma combined its shapes, F9b).
      paths: node.type === "VECTOR" && Array.isArray(node.vectorPaths) ? node.vectorPaths.map((path) => ({ windingRule: path.windingRule, data: path.data }))
        : node.type === "BOOLEAN_OPERATION" && Array.isArray(node.fillGeometry) ? node.fillGeometry.map((path) => ({ windingRule: path.windingRule, data: path.data })) : null,
      operation: node.type === "BOOLEAN_OPERATION" ? node.booleanOperation : undefined,
    } };
    // A boolean group's shapes, each at its X / Y inside it.
    if (node.type === "BOOLEAN_OPERATION") {
      read_.children = [];
      for (const child of node.children || []) {
        if (child.visible === false) continue;
        const kid = await read(child);
        if (!kid) continue;
        placed(kid, child, node);
        read_.children.push(kid);
      }
    }
    return read_;
  }
  if (DRAWING.has(node.type)) return { type: node.type, name: node.name };
  const visible = (node.children || []).filter((child) => child.visible);
  if (visible.length && visible.every((child) => child.type === "INSTANCE")) {
    const sets = await Promise.all(visible.map(setOf));
    if (sets.every((set) => set && set.name === "Primitives/Table/Data-Row")) return readTable(node, visible, root);
  }
  if (await isSheet(visible)) return readSheet(node, visible, root);
  const out = { type: node.type, id: node.id, name: node.name, ...frameOf(node, root), children: [] };
  // A page's own main or set (figma-push localModel): its Studio id, description and link; a variant's values, or the
  // properties a set or lone main defines.
  if (node.type === "COMPONENT" || node.type === "COMPONENT_SET") {
    out.local = studioData(node, "local") || node.id;
    if (node.description) out.description = node.description;
    const link = Array.isArray(node.documentationLinks) && node.documentationLinks[0] ? node.documentationLinks[0].uri : null;
    if (link) out.link = link;
    let definitions = {};
    try {
      if (node.parent && node.parent.type === "COMPONENT_SET") out.variant = node.variantProperties || {};
      else definitions = node.componentPropertyDefinitions || {};
    } catch (e) { definitions = {}; }
    const properties = [];
    for (const [key, definition] of Object.entries(definitions)) {
      if (definition.type === "VARIANT") continue;
      const property = { name: key.split("#")[0], type: definition.type };
      if (definition.type === "INSTANCE_SWAP") property.default = await swapName(definition.defaultValue);
      else if (definition.type !== "SLOT") property.default = definition.defaultValue;
      properties.push(property);
    }
    if (properties.length) out.properties = properties;
  }
  // A frame without auto layout (Figma's free frame): its own size, its layers at their X / Y (a Zen free Box).
  if (!root && own("layoutMode") === "NONE") out.fixed = { w: Math.round(node.width * 100) / 100, h: Math.round(node.height * 100) / 100 };
  // A GROUP's box (a Zen group's width and height; the live Zen file 2026-10-19 read none and the group came back NaN).
  if (node.type === "GROUP") Object.assign(out, { width: Math.round(node.width * 100) / 100, height: Math.round(node.height * 100) / 100 });
  // Clip content: a frame inside the page that clips (the page frame itself is the screen, which always does).
  if (!root && own("clipsContent") === true) out.clip = true;
  // Overflow scrolling (Stack / Box scroll) and a background bound to a colour variable (a Box's surface).
  if (!root && own("overflowDirection") && node.overflowDirection !== "NONE") out.scroll = node.overflowDirection;
  // Figma's explicit variable modes (Change variable mode): { collection name: mode name } (Studio Variables v2: modes).
  const explicit = own("explicitVariableModes");
  if (explicit && Object.keys(explicit).length) {
    const modes = {};
    for (const [collectionId, modeId] of Object.entries(explicit)) {
      let collection = null;
      try { collection = await figma.variables.getVariableCollectionByIdAsync(collectionId); } catch (e) { collection = null; }
      const mode = collection ? collection.modes.find((each) => each.modeId === modeId) : null;
      if (collection && mode) modes[collection.name] = mode.name;
    }
    if (Object.keys(modes).length) out.modes = modes;
  }
  const paint = !root && Array.isArray(own("fills")) ? node.fills.find((fill) => fill.visible !== false && fill.type === "SOLID") : null;
  const fill = paint ? await variableName(paint.boundVariables && paint.boundVariables.color && paint.boundVariables.color.id) : null;
  if (fill) out.fill = fill;
  // An image fill (F8, figma-image.mjs): the picture back by its Studio src.
  const imageFill = !root ? readImageFill(node) : null;
  if (imageFill) out.imageFill = imageFill;
  // A gradient fill (figma-gradient.mjs): its type, transform and stops' variables.
  const gradientFill = !root ? await readGradientFill(node) : null;
  if (gradientFill) out.gradientFill = gradientFill;
  // Its stroke (variable, weight per side, dash), corners and their variables, effect style, opacity, rotation and
  // mirror: one Zen frame (figma-push frameLook, the other way). The page frame itself is the Screen.
  if (!root) {
    const strokePaint = Array.isArray(own("strokes")) ? node.strokes.find((p) => p.visible !== false && p.type === "SOLID") : null;
    if (strokePaint) {
      out.stroke = (await variableName(strokePaint.boundVariables && strokePaint.boundVariables.color && strokePaint.boundVariables.color.id)) || "unbound";
      const sides = [own("strokeTopWeight"), own("strokeRightWeight"), own("strokeBottomWeight"), own("strokeLeftWeight")];
      out.strokeWeights = sides.every((v) => typeof v === "number") ? sides : [0, 1, 2, 3].map(() => (typeof own("strokeWeight") === "number" ? node.strokeWeight : 1));
      if (Array.isArray(own("dashPattern")) && node.dashPattern.length) out.dash = node.dashPattern;
    }
    const corners = [own("topLeftRadius"), own("topRightRadius"), own("bottomRightRadius"), own("bottomLeftRadius")].map((v) => (typeof v === "number" ? v : 0));
    if (corners.some((v) => v > 0)) {
      const bound = node.boundVariables || {};
      out.radii = corners;
      out.radiiVars = await Promise.all(["topLeftRadius", "topRightRadius", "bottomRightRadius", "bottomLeftRadius"].map((field) => variableName(bound[field] && bound[field].id)));
    }
    // Corner smoothing (0–1), when set.
    if (typeof own("cornerSmoothing") === "number" && node.cornerSmoothing > 0) out.cornerSmoothing = node.cornerSmoothing;
    if (typeof own("effectStyleId") === "string" && node.effectStyleId) {
      const style = await figma.getStyleByIdAsync(node.effectStyleId);
      if (style) out.effectStyle = style.name;
    }
    if (typeof node.opacity === "number" && node.opacity < 1) out.opacity = node.opacity;
    // Its layer blend: Pass through is a frame's and a group's default.
    if ("blendMode" in node && typeof node.blendMode === "string" && node.blendMode !== "PASS_THROUGH") out.blendMode = node.blendMode;
    // relativeTransform [[a, c, x], [b, d, y]] = R(θ)·S: a mirror (negative determinant) reads as a horizontal flip.
    const t = node.relativeTransform;
    if (t) {
      const mirrored = t[0][0] * t[1][1] - t[0][1] * t[1][0] < 0;
      const degrees = Math.round((Math.atan2(mirrored ? t[1][0] : -t[1][0], mirrored ? -t[0][0] : t[0][0]) * 180) / Math.PI * 100) / 100;
      if (mirrored) out.flip = "horizontal";
      if (degrees % 360 !== 0) out.rotation = degrees;
    }
  }
  const layout = await layoutOf(node);
  if (layout) out.layout = layout;
  // Fix position when scrolling: Figma's Fixed layers are a frame's last numberOfFixedChildren (figma-push sticky).
  const fixedFrom = (node.children || []).length - (own("numberOfFixedChildren") || 0);
  let index = -1;
  for (const child of node.children || []) {
    index += 1;
    const read_ = await read(child);
    if (!read_) continue;
    if (index >= fixedFrom) read_.scrollBehavior = "FIXED";
    // A grid's child: its cell (column and row from 0, its spans).
    if (own("layoutMode") === "GRID") read_.cell = { col: child.gridColumnAnchorIndex, row: child.gridRowAnchorIndex, span: child.gridColumnSpan, rowSpan: child.gridRowSpan };
    else placed(read_, child, node);
    maskOf(read_, child);
    out.children.push(read_);
  }
  return out;
};
// Figma's Sticky (Prototype > Scroll behavior) is not in the Plugin API; the frame's REST export carries it. Read only
// where something scrolls (a Sticky layer sticks to a scrolling frame).
const stickyIdsOf = async (root) => {
  const ids = new Set();
  try {
    const rest = await root.exportAsync({ format: "JSON_REST_V1" });
    const walk = (entry) => { if (entry.scrollBehavior === "STICKY_SCROLLS") ids.add(entry.id); (entry.children || []).forEach(walk); };
    walk(rest.document);
  } catch (e) { /* no REST export here: Sticky layers read as scrolling */ }
  return ids;
};
const scrolls = (entry) => Boolean(entry && (entry.scroll || (entry.children || []).some(scrolls) || (entry.slots || []).some((slot) => (slot.children || []).some(scrolls))));
const markSticky = (entry, ids) => {
  if (!entry || typeof entry !== "object") return;
  if (entry.id && ids.has(entry.id) && !entry.scrollBehavior) entry.scrollBehavior = "STICKY_SCROLLS";
  for (const child of entry.children || []) markSticky(child, ids);
  for (const slot of entry.slots || []) for (const child of slot.children || []) markSticky(child, ids);
};
const node = await figma.getNodeByIdAsync(${JSON.stringify(e)});
if (!node) throw new Error("No node " + ${JSON.stringify(e)});
READ_PAGE = studioPageOf(node);
// ASCII only (\\uXXXX for the rest): an answer with many non-ASCII characters was cut short in transit.
const result = node.type === "INSTANCE" || node.type === "TEXT" ? await read(node) : await readFrame(node, true);
// The frame's own interactions (a Screen's After delay: figma-push writes it on the frame).
const ownReactions = result && node.type !== "INSTANCE" && node.type !== "TEXT" ? await reactionsOf(node) : [];
if (ownReactions.length) result.reactions = ownReactions;
// The prototype variables its actions and bindings name (W-52 B4): the page's \`vars\`.
const protoVariables = result && protoVarIds.size ? await protoVariablesOf() : null;
if (protoVariables) result.variables = protoVariables;
if (("overflowDirection" in node && node.overflowDirection !== "NONE") || scrolls(result)) markSticky(result, await stickyIdsOf(node));
const json = JSON.stringify(result).replace(/[\\u0080-\\uffff]/g, (char) => "\\\\u" + char.charCodeAt(0).toString(16).padStart(4, "0"));
const parts = Math.max(1, Math.ceil(json.length / ${Oe}));
return "PART " + (${t} + 1) + "/" + parts + "\\n" + json.slice(${t} * ${Oe}, (${t} + 1) * ${Oe});
`.trim()}var Oe=12e3;function ke(e){let t=e.map(e=>{let t=/^PART (\d+)\/(\d+)\n/.exec(e);return t?{index:Number(t[1]),count:Number(t[2]),data:e.slice(t[0].length)}:{index:1,count:1,data:e}}).sort((e,t)=>e.index-t.index),n=t[0]?.count??0;if(t.length!==n||t.some((e,t)=>e.index!==t+1))throw Error(`figma-pull: ${t.length} of ${n} parts given`);return JSON.parse(t.map(e=>e.data).join(``))}var D=e=>({kind:`literal`,value:e}),Ae=/^(Label|Text|Title|Content)$/;function O(e,t,n){if(e&&n===w){let t=Object.keys(se).find(t=>se[t]===e.split(`/`).pop().trim());if(t)return t}if(e){let t=e.split(`/`).pop().trim().toLowerCase().replace(/\s+/g,`-`),r=ne[t]??t;if(n.some(([,e])=>e===r))return r}return typeof t==`number`?n.reduce((e,n)=>Math.abs(n[0]-t)<Math.abs(e[0]-t)?n:e)[1]:null}var k=(e,t)=>t.iconNames?t.iconNames.has(e):/^(icon|ic)-[a-z0-9-]+$/.test(e),je=new Set([`Card`,`ListBox`]);function Me(e){return e?.Theme===`Flat`?{...e,Theme:`Default`}:e?.Theme===`Border`&&e.Surface===`Flat`?{...e,Theme:`Flat-Border`,Surface:`Default`}:e}function A(e,t,n,r,i){je.has(t.code)&&e.props&&(e={...e,props:Me(e.props)});let a={},o=new Set,s=new Map,c=n.apiProps[t.code],l=(e,n,r,i)=>c?.get(e)===void 0?i===t.defaults[r]:E(n,c.get(e));for(let c of t.own){let u=c.label??c.prop,d=e.props?.[u];if(d!==void 0){if(o.add(u),c.type===`VARIANT`){let e=c.options?.[d];if(e===void 0){r.push(`${i}: ${u} "${d}" has no Zen value`);continue}let t=e===`true`||e!==`false`&&e;l(c.prop,t,u,d)||(a[c.prop]=D(t));continue}if(c.type===`BOOLEAN`){l(c.prop,!!d,u,d)||(a[c.prop]=D(!!d));continue}if(c.type===`INSTANCE_SWAP`){let e=String(d);s.set(c.prop,{figmaName:u,icon:e,zen:k(e,n),isDefault:d===t.defaults[u]});continue}d!==t.defaults[u]&&c.type===`TEXT`&&(a[c.prop]=D(String(d)))}}let u=new Set;for(let n of t.toggles??[]){let c=e.props?.[n.label];if(c===void 0||(o.add(n.label),u.add(n.prop),c!==!0))continue;let l=s.get(n.prop);if(l){l.zen?a[n.prop]=D(l.icon):r.push(`${i}: ${l.figmaName} swaps in "${l.icon}", not a Zen icon (left out)`);continue}c!==t.defaults[n.label]&&(typeof n.on==`string`&&n.on!==`slot`?a[n.prop]=D(n.on):n.on===`slot`&&e.slots?.length||r.push(`${i}: ${n.label} on needs content the design does not carry (${n.prop})`))}for(let[e,t]of s)u.has(e)||t.isDefault||(t.zen?a[e]=D(t.icon):r.push(`${i}: ${t.figmaName} swaps in "${t.icon}", not a Zen icon (left out)`));if(t.setProp){let e=c?.get(t.setProp);(e===void 0?t.setValue!==t.setDefault:!E(t.setValue,e))&&(a[t.setProp]=D(t.setValue))}let d=Object.entries(e.props??{}).find(([e,t])=>!o.has(e)&&Ae.test(e)&&typeof t==`string`)?.[1]??e.text;return typeof d==`string`&&d.trim()&&(!c||c.has(`children`)?a.children=D(d):c.has(`placeholder`)&&(a.placeholder=D(d))),a}var Ne={1:`Heading/1`,2:`Heading/4`,3:`Heading/Subheading`,4:`Body/Extra/Bold`,5:`Body/Base/Bold`,6:`Body/Base/Bold`},j=new Map;for(let e of t){let t=n(e);t&&!j.has(t)&&j.set(t,e)}var Pe=new Set([`Avatar/Single`,`Dock-Icon`,`icon-media-file`,`Thumbnail`,`Flag`]);function Fe(e,t,n,r){let i=(e.slots??[]).find(e=>e.name===`Contents`),a=i?.children?.length===1&&/Slot\/Info-Content$/.test(i.children[0].set?.name??``)?i.children[0]:null,o=a?(a.slots??[]).flatMap(e=>e.children??[]).filter(e=>e.type===`TEXT`):[],s=o.find(e=>e.name===`Title`)?.characters??X(e,`Title`),c=o.find(e=>e.name===`Subtitle`)?.characters??X(e,`Subtitle`);typeof s==`string`&&s&&(t.title=D(s)),typeof c==`string`&&c&&(t.caption=D(c)),a&&r.slots.add(`Contents`);let l=(e.nested??[]).find(e=>Pe.has(e.set?.name)&&!e.path.includes(`/`));if(l){r.nested.add(l);let e=G({type:`INSTANCE`,name:l.path,set:l.set,props:l.props??{},...typeof l.text==`string`?{text:l.text}:{}},n);e&&(t.leading={kind:`element`,node:e})}for(let t of e.nested??[])/^Trailing(\/|$)/.test(t.path)&&r.nested.add(t);let u=[...e.innerSlots??[],...e.slots??[]].filter(e=>e.name===`Actions`),d=u.flatMap(e=>e.children??[]).map(e=>G(e,n)).filter(Boolean);for(let e of u)r.slots.add(e.name);d.length&&(t.trailing={kind:`element`,node:d.length===1?d[0]:{kind:`element`,name:`Stack`,props:{direction:D(`row`),gap:D(`xs`)},children:d}})}var Ie=new Set([`InputField`,`SelectField`,`DateField`,`NumberField`,`TextAreaField`,`AutocompleteField`,`RichTextField`]);function Le(e,t,n){let r=(e.nested??[]).find(e=>/(^|\/)Label$/.test(e.path)),i=typeof r?.props?.Label==`string`?r.props.Label:X(e,`Label`)??r?.text;typeof i==`string`&&i&&e.props?.Label!==!1&&(t.label=D(i)),r&&n.nested.add(r);let a=X(e,`Text`);typeof a==`string`&&a&&(t[e.props?.State===`Inputted`?`defaultValue`:`placeholder`]=D(a));let o=X(e,`Message`);e.props?.[`Help-Text`]===!0&&(typeof o==`string`&&o?t[e.props?.State===`Error`?`errorMessage`:`helpText`]=D(o):t.helpText?.value===`Help text`&&delete t.helpText)}var Re=new Set([`Checkbox`,`RadioButton`,`Toggle`]);function ze(e,t,n){let r=(e.nested??[]).find(e=>e.path===`Content`);r&&n.nested.add(r);let i=X(e,`Label`)??r?.text??e.text;typeof i==`string`&&i&&(t.label=D(i));let a=X(e,`Subtext`);typeof a==`string`&&a&&r?.props?.Subtext!==!1&&(t.caption=D(a))}var Be={"Child-Header-Content":`Header-Content`,"Child-Body-Content":`Body-Content`,"Child-Footer-Content":`Footer-Content`},Ve={Sidebar:{"Header-Content":`brand`,"Footer-Content":`footer`},DashboardHeader:{"Leading-Slots":`leading`,"Center-Slots":`center`,"Trailing-Slots":`trailing`,"Control-Slots":`controls`,"Action-Slots":`actions`},ListBox:{"Header-Slot":`header`,"Footer-Slot":`footer`},Metric:{"Custom-Slot":`custom`},MetricCard:{"Custom-Slot":`custom`},Metric:{"Custom-Slot":`custom`}};function He(e,t,n){let r=e=>e.type===`INSTANCE`&&/(^|\/)LOGO$/.test(e.set?.name??``),i=e=>e.type===`INSTANCE`&&/^icon-layout-(left|right)-line$/.test(e.props?.[`Leading-Icon-Src`]??e.icon??``),a=e=>r(e)||i(e)||e.type===`FRAME`&&(e.children??[]).length>0&&e.children.every(a),o=L(e.children??[]);return o.some(r)&&t.notes.push(`${n}: Figma's sample LOGO left out (the Sidebar's logo or brand is the page's)`),o.some(i)&&t.notes.push(`${n}: its Collapse button is the Sidebar's own (drawn with onCollapsedChange): left out`),{...e,children:(e.children??[]).filter(e=>!a(e))}}var Ue={"Primitives/Side-Bar/Menu-Item/Master":`SidebarMenuItem`},We={Sidebar:`selectedId`,Segmented:`defaultValue`,Tabs:`defaultValue`,BottomNavigation:`value`},Ge={InputConditionItem:`label`},Ke={Segmented:`leading`},qe={"Actions-Cell":`actions`,"Text-Cell":`text`,"Editabled-Cell":`text`,"Dock-Icon-Cell":`dock-icon`,"Basic-Icon-Cell":`icon`,"Avatar-Cell":`avatar`,"Photo-Cell":`photo`,"Badge-Cell":`badge`,"Tag-Cell":`tag`,"Trend-Cell":`trend`,"Progress-Cell":`progress`},Je=new Set([`avatar`,`photo`,`icon`,`dock-icon`,`file-icon`]),Ye={"Badge-Status":`badge-status`,"Avatar/Stack":`avatar-stack`,"icon-media-file":`file-icon`},M=e=>(e?.parts??[]).find(e=>Ye[e.set?.name]),Xe=(e,t)=>{let n=e.map(e=>e.cells[t]).filter(Boolean);return n.find(e=>e.kind||e.parts?.length||e.layer)??n[0]??{}},Ze=Object.fromEntries(Object.entries(Se).map(([e,t])=>[t,e])),N={Badge:{layer:`Badge`,props:{size:`medium`,theme:`neutral`,background:`subtle`,leadingIcon:!1}},IconButton:{layer:`Button`,props:{size:`md`,level:`primary`,appearance:`flat`}},DockIcon:{layer:`Dock-Icon`,props:{theme:`neutral`,background:`subtle`}},Avatar:{layer:`Avatar`,props:{background:`subtle`,theme:`neutral`}}},Qe=e=>e.split(/\s+/).filter(Boolean).slice(0,2).map(e=>e[0]?.toUpperCase()??``).join(``),$e=(e,t,n=!1)=>e===`Avatar`?{...N.Avatar.props,...n?{background:`solid`}:{},size:t.caption?`sm`:`xs`,shape:t.content===`photo`?`square`:`circle`}:e===`DockIcon`?{size:t.caption||n?`sm`:`xs`,...N.DockIcon.props}:N[e].props,et=`icon-dots-vertical-line`,tt=[[/chevron-right|arrow-right|arrow-up-right|link-external/,`Open`],[/dots-(?:vertical|horizontal)|more/,`More actions`],[/edit|pencil/,`Edit`],[/trash|delete/,`Delete`],[/eye/,`View`],[/download/,`Download`],[/copy/,`Copy`],[/share/,`Share`],[/plus/,`Add`]],nt=e=>tt.find(([t])=>t.test(e))?.[1]??I(e);function rt(e,t,n,r){let i=new Set;return(e.parts??[]).flatMap(e=>{let a=t.sets.get(e.set?.id)??t.sets.get(e.set?.name);if(a?.code!==`IconButton`)return[];let o=A(e,a,t,n,r),s=typeof o.icon?.value==`string`?o.icon.value:et,c=nt(s),l={id:D(F(P(c),i)),icon:D(s),label:D(c)};for(let e of[`size`,`level`])o[e]&&!E(o[e].value,N.IconButton.props[e])&&(l[e]=o[e]);return[{fields:l}]})}function it(e,t){let n=e.map(e=>e?.layer??null);if(!n.some(Boolean))return null;let r=[...new Set(n.flatMap(e=>Object.keys(e?.variant??{})))],i=r.find(e=>new Set(n.map(t=>t?.variant?.[e])).size>1)??r[0],a=e.map((e,t)=>n[t]?String(n[t].variant?.[i]??e.texts?.[0]??``):e?.texts?.[0]??``),o=new Map;n.forEach((e,t)=>{e&&a[t]&&!o.has(a[t])&&o.set(a[t],e)});let s=[...o.values()][0],c=s&&!s.page?t.local.variants.get(J(s.local,t))??[]:[],l=[...new Set([...c.map(e=>e.variant?.[i]).filter(e=>typeof e==`string`&&e),...o.keys()])],u={};for(let e of l){let n=jn(o.get(e)??{type:`INSTANCE`,name:s.name,local:s.local,variant:{[i]:e}},t);n&&(u[e]={kind:`element`,node:n})}return Object.keys(u).length?{values:a,cells:{kind:`object`,fields:u}}:null}function at(e,t){let{mapping:n,notes:a}=t,o=`Table "${e.name}"`,s=e.header??[],c=e.rows[0]?.cells??[],l=new Set,u=[],d=!!s[0]?.checkbox;for(let r=+!!d;r<Math.max(s.length,c.length);r+=1){let c=s[r]??{},d=Xe(e.rows,r),f=it(e.rows.map(e=>e.cells[r]),t);if(f){let e=F(P(c.label||`column ${r+1}`),l),t={id:D(e),header:D(c.label??``),cells:f.cells};c.sort&&(t.sortable=D(!0)),(d.align??c.align)===`Right`&&(t.align=D(`right`)),!(d.fill??c.fill)&&(d.w??c.w)&&(t.width=D(`${d.w??c.w}px`)),u.push({index:r,id:e,content:`layer`,caption:!1,fields:t,actions:null,values:f.values});continue}let p=d.kind===`Avatar-Cell`&&(d.parts??[]).some(e=>/^Avatar\b/.test(e.set?.name??``)&&e.props?.Shape===`Square`),m=d.kind===`Control-Cell`?{Checkbox:`checkbox`,Toggle:`toggle`}[d.props?.Type]??null:p?`photo`:M(d)&&(!d.kind||d.kind===`Text-Cell`||d.kind===`Group-Avatar-Cell`)?Ye[M(d).set.name]:d.kind?qe[d.kind]??null:`text`,h=c.label?`the “${c.label}” column`:`column ${r+1}`;if(!m){a.push(`${o}: ${h} (${d.kind}${d.props?.Type?` ${d.props.Type}`:``}) has no Table content in code: left out`);continue}let g=m===`actions`?rt(d,n,a,`${o} › ${h}`):null;if(g&&!g.length){a.push(`${o}: ${h} (Actions-Cell) holds no icon button: left out`);continue}let _=F(P(c.label||(g?`actions`:`column ${r+1}`)),l),v={id:D(_),header:D(c.label??``)};c.sort&&(v.sortable=D(!0)),(d.align??c.align)===`Right`&&(v.align=D(`right`)),!(d.fill??c.fill)&&(d.w??c.w)&&(v.width=D(`${d.w??c.w}px`)),m!==`text`&&(v.content=D(m));let y=m===`text`&&e.rows.some(e=>e.cells[r]?.date);y&&(v.edit=D(`date`)),g&&(v.actions={kind:`array`,items:g.map(e=>({kind:`object`,fields:e.fields}))}),d.props?.Bold===`Yes`&&(v.bold=D(!0));let b=d.props?.Subtext===`Yes`||d.props?.Caption===!0;b&&(v.captionField=D(`${_}Caption`));let x=m===`progress`&&e.rows.some(e=>{let t=e.cells[r]?.texts?.[0];return t&&!/^\d+(\.\d+)?%$/.test(t.trim())});x&&(v.captionField=D(`${_}Caption`));let S=m===`badge-status`&&e.rows.some(e=>{let t=M(e.cells[r]);return t&&t.text!==t.props?.Status});S&&(v.mediaField=D(`${_}Status`));let ee=e=>String(M(e.cells[r])?.props?.Format??``).toLowerCase(),C=m===`file-icon`&&e.rows.some(e=>ee(e)&&ee(e)!==i(e.cells[r]?.texts?.[0]??``));C&&(v.mediaField=D(`${_}Icon`)),m===`avatar-stack`&&a.push(`${o}: ${h} (Avatar/Stack) holds no names in Figma: its people are numbered`),c.icon&&(k(c.icon,n)?v.icon=D(c.icon):a.push(`${o}: ${h}'s header icon "${c.icon}" is not a Zen icon (left out)`)),u.push({index:r,id:_,content:m,caption:b,fields:v,actions:g,dated:y,worded:x,stepped:S,formatted:C})}let f={},p=e.rows.map((e,i)=>{let s=`row-${i+1}`,c={id:s};for(let l of u){let d=e.cells[l.index];if(!d)continue;if(l.values){c[l.id]=l.values[i]??``;continue}let p=d.parts??[],m=new Set(p.map(e=>e.text).filter(e=>typeof e==`string`)),h=(d.texts??[]).map(e=>e.replace(/\u2028/g,` `));if(l.actions){rt(d,n,[],`${o} › ${l.id}`).forEach((e,t)=>{let n=l.actions[t]?.fields??{},r={};for(let t of[`icon`,`size`,`level`]){let i=e.fields[t]?.value??(t===`icon`?void 0:N.IconButton.props[t]),a=n[t]?.value??(t===`icon`?void 0:N.IconButton.props[t]);i!==void 0&&!E(i,a)&&(r[t]=D(i))}Object.keys(r).length&&(f[`Row[${s}]/${l.id}/${N.IconButton.layer}${l.actions.length>1?`[${t}]`:``}`]={kind:`object`,fields:r})});continue}if(l.content===`badge`||l.content===`tag`){let e=p.filter(e=>/^(Badge|Tag)\b/.test(e.set?.name??``)).map(e=>e.props?.Text??e.text??``);c[l.id]=e.length===1?e[0]:e.length?e:h[0]??``}else if(l.content===`progress`){let e=/^\s*(\d+(?:\.\d+)?)\s*(?:\/|of)\s*(\d+(?:\.\d+)?)/.exec(h[0]??``);c[l.id]=e&&Number(e[2])?Math.round(Number(e[1])/Number(e[2])*100):Number.parseFloat(h[0]??``)||0,l.worded&&h[0]&&(c[`${l.id}Caption`]=h[0])}else if(l.content===`badge-status`){let e=M(d),t=Ze[e?.props?.Status]??`to-do`;c[l.id]=e?l.stepped?e.text??``:t:``,e&&l.stepped&&(c[`${l.id}Status`]=t);continue}else if(l.content===`avatar-stack`){let e=M(d);c[l.id]=e?p.filter(e=>/^Avatar\/Single\b/.test(e.set?.name??``)).map((e,t)=>`Person ${t+1}`):``,e&&!c[l.id].length&&(c[l.id]=[`Person 1`,`Person 2`,`Person 3`]);continue}else if(l.content===`checkbox`||l.content===`toggle`)c[l.id]=p.some(e=>e.props?.State===`Checked`||e.props?.Checked===!0||e.props?.Select===`Yes`);else{let e=Je.has(l.content)?h.filter(e=>!m.has(e)):h;c[l.id]=l.dated&&d.date?r(e[0]??``,t.locale)??e[0]??``:e[0]??``,l.caption&&e[1]&&(c[`${l.id}Caption`]=e[1]),l.formatted&&(c[`${l.id}Icon`]=String(M(d)?.props?.Format??``).toLowerCase())}let g=p.map(e=>({part:e,set:n.sets.get(e.set?.id)??n.sets.get(e.set?.name)})).filter(({set:e})=>e&&e.code!==`IconButton`&&N[e.code]);g.forEach(({part:e,set:t},r)=>{let i=N[t.code],d=A(e,t,n,a,`${o} › ${l.id}`),p=n.apiProps[t.code],m={},h=$e(t.code,l,l===u[0]&&d.theme?.value!==`photo`);for(let[e,t]of Object.entries(h)){let n=d[e]?.value??p?.get(e);n!==void 0&&!E(n,t)&&(m[e]=D(n))}for(let[e,t]of Object.entries(d))!(e in h)&&e!==`children`&&(m[e]=t);t.code===`Avatar`&&typeof e.text==`string`&&e.text&&e.text!==Qe(String(c[l.id]??``))&&(m.children=D(e.text)),m.theme?.value===`emoji`&&(delete m.icon,e.text&&(m.emoji=D(e.text))),Object.keys(m).length&&(f[`Row[${s}]/${l.id}/${i.layer}${g.length>1?`[${r}]`:``}`]={kind:`object`,fields:m})})}return c}),m=e.name.replace(/[-_]+/g,` `).replace(/\s+/g,` `).trim(),h={"aria-label":D(m.charAt(0).toUpperCase()+m.slice(1).toLowerCase()),columns:{kind:`array`,items:u.map(e=>({kind:`object`,fields:e.fields}))},rows:{kind:`array`,items:p.map(e=>({kind:`object`,fields:Object.fromEntries(Object.entries(e).map(([e,t])=>[e,Array.isArray(t)?{kind:`array`,items:t.map(D)}:D(t)]))}))}};Object.keys(f).length&&(h.overrides={kind:`object`,fields:f}),d&&(h.selectable=D(!0));let g=s.findIndex(e=>e.sorted),_=u.find(e=>e.index===g);return _&&(h.sort={kind:`object`,fields:{columnId:D(_.id),direction:D(s[g].sorted)}}),{kind:`element`,name:`Table`,props:h,children:[]}}function ot(e,t){let n=e.header??[],r=e.rows[0]?.cells??[],i=new Set,a=[];for(let e=0;e<Math.max(n.length,r.length);e+=1){let t=n[e]??{},o=r[e]??{},s=F(P(t.label||`column ${e+1}`),i),c={id:D(s),header:D(t.label??``)};!(o.fill??t.fill)&&(o.w??t.w)&&(c.width=D(`${o.w??t.w}px`)),o.kind&&o.kind!==`text`&&(c.content=D(o.kind)),o.bold&&(c.bold=D(!0)),a.push({index:e,id:s,fields:c})}let o=e.rows.map((e,t)=>{let n={id:D(`row-${t+1}`)};for(let t of a){let r=e.cells[t.index];r&&(n[t.id]=D(String(r.text??``).replace(/\u2028/g,` `)))}return{kind:`object`,fields:n}}),s=e.name.replace(/[-_]+/g,` `).replace(/\s+/g,` `).trim();return{kind:`element`,name:`SheetTable`,props:{"aria-label":D(s.charAt(0).toUpperCase()+s.slice(1)),columns:{kind:`array`,items:a.map(e=>({kind:`object`,fields:e.fields}))},rows:{kind:`array`,items:o}},children:[]}}var st=new Set([`DashboardHeader`]);function ct(e,t,n){let[r=0,i=0,a=0,o=0]=t.layout.padding;(r!==a||o!==i)&&n.notes.push(`${e.name} "${t.name}": padding ${[r,i,a,o].join(`/`)} differs by side; the Stack around it takes ${Math.max(r,a)} above and below, ${Math.max(o,i)} at the sides`);let s=e=>O(null,e,w),c=r===a&&o===i&&r===o?{padding:D(s(r))}:{paddingX:D(s(Math.max(o,i))),paddingY:D(s(Math.max(r,a)))};return{kind:`element`,...Z(t,n,`pad`)?{id:Z(t,n,`pad`)}:{},name:`Stack`,props:c,children:[e]}}var lt={Card:{Button:`Sub-Action`}},ut=(e,t)=>{let[n,...r]=String(t).split(`/`),i=lt[e]?.[n];return i?[i,...r].join(`/`):t},dt=e=>e.flatMap(e=>e.type===`TEXT`?[e]:dt(e.children??[]));function ft(e,t,n){let r=new Set,i=t.type?.value??`control-bar`;if(delete t.subheading,delete t.childTitle,i===`main`){let i=(e.slots??[]).find(e=>e.name===`Header-Text`),a=(i?.children??[]).filter(e=>!(e.name===`Heading-Wrapper`||e.type===`TEXT`&&e.name===`SubHeading`));if(a.length)return t.type=D(`custom`),n.notes.push(`DashboardHeader "${e.name}": its Header-Text holds layers of its own (${a.map(e=>e.name??e.type).join(`, `)}), so the row is type="custom" with every slot's content`),{handled:r,children:!0};if(i){r.add(`Header-Text`);let e=dt(i.children??[]),n=t=>e.find(e=>e.name===t)?.characters,a=e.find(e=>e.name!==`Child`&&e.name!==`SubHeading`)?.characters;a&&(t.title=D(a.replace(/\u2028/g,` `))),n(`Child`)&&(t.childTitle=D(n(`Child`))),n(`SubHeading`)&&(t.subheading=D(n(`SubHeading`)))}else{let n=(t,n)=>e.edits?.find(e=>e.layer?.at?.(-1)===t)?.visible??e.props?.[n]===!0;typeof e.text==`string`&&e.text&&(t.title=D(e.text)),n(`Child`,`Child-Heading`)&&e.texts?.Child&&(t.childTitle=D(e.texts.Child)),n(`SubHeading`,`Subheading`)&&e.texts?.SubHeading&&(t.subheading=D(e.texts.SubHeading))}}if(i===`control-bar`){if(e.props?.Search!==!1){let r=Array.isArray(e.texts)?e.texts.find(e=>/^Search(\/|$)/.test(e.path??``))?.characters:void 0,i=(e.nested??[]).find(e=>e.path===`Search`)?.text??r??`Search`;t.search={kind:`element`,node:{kind:`element`,...Z(e,n,`search`)?{id:Z(e,n,`search`)}:{},name:`Search`,props:{size:D(`md`),placeholder:D(i)},children:[]}}}let r=X(e,`Subheading`);e.props?.Subheading===!0&&r&&(t.subheading=D(r))}return{handled:r,children:i===`custom`}}var pt={bell:`Notifications`,"message-chat-circle":`Messages`,settings:`Settings`,"help-circle":`Help`,mail:`Inbox`};function mt(e,t){let n=e.icon&&k(e.icon,t.mapping)?e.icon:`icon-bell-01-line`;(!e.icon||n!==e.icon)&&t.notes.push(`AppShellAction "${e.name}": the Action-Item's icon was not read (${e.icon??`none`}): it draws ${n}`);let r=n.replace(/^(icon|ic)-/,``).replace(/(-\d+)?-(line|solid|duotone)$/,``),i={icon:D(n),"aria-label":D(e.name&&!e.name.includes(`/`)?e.name:pt[r]??I(n))};if(e.props?.Theme===`Flat`&&(i.appearance=D(`flat`)),e.props?.Notification!==!1){let t=Number.parseInt(e.text??``,10);e.props?.[`Noti-type`]===`Number`&&t>0?i.count=D(t):i.dot=D(!0)}return{kind:`element`,name:`AppShellAction`,props:i,children:[]}}var ht=h,gt=new Set([`Stack`,`Grid`,`Box`,`Text`,`Card`,`ListBox`]),_t=new Set([`Card`,`ListBox`]),vt=new Set([`Stack`,`Grid`,`Box`]),yt=240,bt=new Set([`VECTOR`,`RECTANGLE`,`ELLIPSE`,`LINE`,`STAR`,`POLYGON`,`BOOLEAN_OPERATION`]),P=e=>e.toLowerCase().normalize(`NFD`).replace(/[̀-ͯ]/g,``).replace(/[^a-z0-9]+/g,`-`).replace(/^-|-$/g,``)||`item`;function F(e,t){let n=e;for(let r=2;t.has(n);r+=1)n=`${e}-${r}`;return t.add(n),n}var I=e=>{let t=e.replace(/^(icon|ic)-/,``).replace(/(-\d+)?-(line|solid|duotone)$/,``).replace(/-/g,` `);return t.charAt(0).toUpperCase()+t.slice(1)},xt=`Primitives/Side-Bar/Menu-Item/Master`,St=e=>e?.set?.name===xt&&e.props?.Level===`Child`,Ct=e=>{if(!St(e))return e;let t=(e.nested??[]).find(e=>e.path===`Master`);return{...e,props:{...e.props,...t?.props??{}},text:t?.text??e.text}},wt=e=>{let t=[],n=null;for(let r of e)St(r)&&n?n.subRows.push(r):r?.set?.name===xt?t.push(n={...r,subRows:[]}):(n=null,t.push(r));return t};function Tt(e,t,{labelKey:n=`label`,iconKey:r=`icon`,where:i}){let a=Ct(e),o=a.props??{},s=e=>e===`True`||e===`False`,c=Object.entries(o).find(([e,t])=>Ae.test(e)&&typeof t==`string`&&!s(t))?.[1]??a.text??``,l=o.Label===!1||o.Label===`False`?``:c,u=Object.entries(o).find(([e])=>/^(Leading-)?Icon-Src$/.test(e))?.[1],d=Object.entries(o).find(([e])=>/^(Leading-)?Icon$/.test(e))?.[1],f=typeof u==`string`&&d!==!1?u:null,p={id:D(F(P(l||(f?I(f):`item`)),t.ids)),[n]:D(l)};if(f&&k(f,t.mapping)?p[r]=D(f):f&&t.notes.push(`${i} "${l||a.name}": Icon-Src "${f}" is not a Zen icon (left out)`),l||(p[`aria-label`]=D(f?I(f):a.name),t.notes.push(`${i} "${a.name}": no label shows in Figma; its aria-label "${p[`aria-label`].value}" comes from ${f?`its icon`:`its layer`}`)),a.set?.name===xt){o.Theme===`Accent`&&(p.theme=D(`accent`)),o.State===`Disabled`&&(p.disabled=D(!0));let t=o.Counter===!0?(a.nested??[]).find(e=>e.path===`Counter`||e.path===`Master/Counter`)?.text:null;t&&(p.counter=D(/^\d+$/.test(t)?Number(t):t)),o.Dropdown===!0&&!e.subRows?.length&&(p.dropdown=D(!0))}else o.Dropdown===!0&&t.notes.push(`${i} "${l}": Figma shows its dropdown; the design has no sub-items to write`);return p}function Et(e,t,n,r){let i=/Floating-Glass$/.test(n)?`floating-glass`:/Floating$/.test(n)?`floating`:`default`,a=e.filter(e=>e.props?.Type!==`Action`);a.some(e=>e.props?.Label===!0)&&(t.showLabels=D(!0));let o=String(a[0]?.props?.Theme??``);if(/^Accent/.test(o)&&(t.theme=D(`accent`)),i!=="default"&&o){let e=/-Solid$/.test(o)?`solid`:/-Surface$/.test(o)?`surface`:`subtle`;e!==(i===`floating-glass`?`subtle`:`surface`)&&(t.selection=D(e))}let s=e.find(e=>e.props?.Type===`Action`),c=s?.props?.[`Icon-Src`];i==="default"&&s&&typeof c==`string`&&k(c,r.mapping)&&(t.action={kind:`object`,fields:{icon:D(c),label:D(s.name&&s.name!==s.set?.name?s.name:I(c))}})}function Dt(e,t){let n=e=>(e.nested??[]).find(e=>e.path===`Item`)?.props??{};e.length&&n(e[0]).Level!==`Master`&&(t.master=D(!1)),e.length&&e.every(e=>n(e).Emphasis===`Medium`)&&(t.emphasis=D(`medium`))}function Ot(e){let t=e.props??{},n=n=>typeof t[n]==`string`?t[n]:X(e,n)??``,r={term:D(n(`Term`)),description:D(n(`Value`))};return t.Emphasis===`Yes`&&(r.emphasis=D(!0)),{kind:`object`,fields:r}}var L=e=>e.flatMap(e=>e.type===`INSTANCE`?[e]:L(e.children??[])),kt=e=>[`Select`,`Selected`,`Active`].some(t=>e.props?.[t]===`Yes`||e.props?.[t]===!0);function At(e,t,n,r,i=!1){if(t.component===`DescriptionList`)return{value:{kind:`array`,items:L(e.children??[]).map(Ot)},selected:null};let a=/\btitle:/.test(t.newItem(0).code)?`title`:`label`,o=Ke[t.component]??`icon`,s=null,c=t.component===`BottomNavigation`,l=e=>{let u=c&&typeof e.props?.[`Label-Text`]==`string`&&/\//.test(e.name??``)?e.props[`Label-Text`]:null,d=Tt(i||c?{...e,props:{...e.props,Label:!0},text:e.text||u||e.name}:e,n,{labelKey:a,iconKey:o,where:`${r} › ${t.itemName}`});c&&e.props?.Noti===!0&&(d.dot=D(!0));let f=e.props?.Badge===!0?(e.nested??[]).find(e=>e.path===`Badge-Counter`)?.text:null;return f&&(d.badge=D(/^\d+$/.test(f)?Number(f):f)),e.subRows?.length&&(d.children={kind:`array`,items:e.subRows.map(l)}),kt(e)&&(s??=d.id.value),{kind:`object`,fields:d}};if(!t.nested)return{value:{kind:`array`,items:wt(L(e.children??[]).filter(e=>!(c&&e.props?.Type===`Action`))).map(l)},selected:s};let u=[];for(let t of e.children??[])t.type===`INSTANCE`?(u.at(-1)?.loose||u.push({loose:!0,rows:[]}),u.at(-1).rows.push(t)):u.push({rows:L(t.children??[]),name:t.name??``});return{value:{kind:`array`,items:u.map(({rows:e,name:n})=>{let r=e.find(e=>/Section-Title$/.test(e.set?.name??``)),a={};return r?a.label=D(r.text??``):i&&/^Section (?!\d+$)(.+)$/.test(n??``)&&(a.label=D(n.slice(8))),a[t.nested]={kind:`array`,items:wt(e.filter(e=>e!==r&&!/(^|\/)Divider$/.test(e.set?.name??e.name??``))).map(l)},{kind:`object`,fields:a}})},selected:s}}function jt(e,t){let n=wt(e.children??[]).map(e=>G(e,t)).filter(Boolean);if(n.length<=1)return n[0]??null;let r=Y({name:e.name,layout:e.layout},n,t),i=Z(e,t);return i&&(r.id=i),W.set(r,e),r}var R=(e,t)=>e?.type===`INSTANCE`&&e.set?(t.mapping.sets.get(e.set.id)??t.mapping.sets.get(e.set.name))?.code??null:null,Mt=(e,t,n)=>e?R(e,n)===t||t===`Sidebar`&&R(en(e)?.inner,n)===`Sidebar`?e:e.type!==`INSTANCE`&&e.children?.length===1?Mt(e.children[0],t,n):null:null,Nt=(e,t)=>R(e,t)===`DashboardHeader`&&e.props?.Type===`Navigation`,Pt=e=>e.type===`INSTANCE`?[e]:(e.children??[]).flatMap(e=>e.type===`SLOT`?e.children??[]:[e]),Ft=/^icon-(layout-(left|right)|menu-01)-line$/,It=e=>e?.name===`Stack`&&e.children.length===1&&Object.keys(e.props).every(e=>/^padding[XY]?$/.test(e))?e.children[0]:e,Lt=e=>e.length===1?{kind:`element`,node:e[0]}:{kind:`fragment`,children:e};function z(e,{name:t,layout:n,source:r},i){if(e.length<=1)return e[0]??null;let a=Y({name:t,layout:n},e,i),o=r?Z(r,i):void 0;return o&&(a.id=o),a}var B=`Header/AppShell`;function Rt(e,t){return e.map((n,r)=>{let i=G(n,t),a=n.name??``;if(i?.name===`Avatar`&&r===e.length-1&&a&&!a.includes(`/`)){let e={name:D(a)};for(let t of[`src`,`theme`])i.props[t]&&(e[t]=i.props[t]);return{...i,name:`AppShellAccount`,props:e,children:[]}}return i}).filter(Boolean)}function zt(e){if(e?.type===`INSTANCE`&&e.set?.name===B)return e;if(e?.type!==`FRAME`||e.composition!==B)return null;let t=[],n=e=>{for(let r of e.children??[])r.type===`SLOT`?t.push(r):r.type!==`INSTANCE`&&n(r)};return n(e),{type:`INSTANCE`,id:e.id,name:e.name,set:{name:B},props:e.compositionProps??{},slots:t}}function Bt(e,t){let{mapping:n,notes:r}=t,i=e.set?n.sets.get(e.set.id)??n.sets.get(e.set.name):null,a=i?A(e,i,n,r,`"${e.name}" (${B})`):{},o=Object.fromEntries([`theme`,`density`].filter(e=>a[e]).map(e=>[e,a[e]])),s=t=>(e.slots??[]).find(e=>e.name===t),c=e=>(e??[]).map(e=>G(e,t)).filter(Boolean),l=(e,t)=>{t&&(o[e]={kind:`element`,node:t})},u=e.props?.[`Top-Header`]===!1?null:s(`Top-Elements`);if(u){let e=e=>(u.children??[]).find(t=>t.name===e&&t.visible!==!1),n=e(`Leading-Slots`),r=e(`Center-Slots`),i=e(`Trailing-Slots`);l(`leading`,z(c(n?.children),{name:`Leading-Slots`,layout:n?.layout,source:n},t)),l(`center`,r?z(c(r.children),{name:`Center-Slots`,layout:r.layout,source:r},t):null),l(`actions`,i?z(Rt(i.children??[],t),{name:`Trailing-Slots`,layout:i.layout,source:i},t):null)}let d=e.props?.Main===!1?null:s(`Main-Element`);d&&l(`main`,z(c(d.children),{name:`Main-Element`,layout:d.layout,source:d},t));let f=c(s(`Sections`)?.children).map(It);return f.length&&(o.sections=Lt(f)),{element:{kind:`element`,name:`AppShellHeader`,props:o,children:[]},collapse:e.props?.[`Collapse Button`]!==!1}}var Vt=e=>e.type===`INSTANCE`||e.children?.length!==1?e:Vt(e.children[0]);function Ht(e,t){let n=e.children??[];if(e.type===`INSTANCE`||e.layout?.mode!==`HORIZONTAL`||n.length<2||n.length>3)return null;let r=Mt(n[0],`Sidebar`,t),i=n[1],a=n[2]?Mt(n[2],`SidePanel`,t):null;if(!r||i.type===`INSTANCE`||i.layout?.mode!==`VERTICAL`||n[2]&&!a)return null;let[o,...s]=i.children??[],c={sidebar:{kind:`element`,node:G(r,t)}},l=s,u=zt(o);if(u){let e=Bt(u,t);Object.keys(e.element.props).length&&(c.header={kind:`element`,node:e.element});let n=en(r)?.inner??r;e.collapse||(c.collapse=D(n.props?.[`Collapse Button`]===!0?`sidebar`:`none`))}else{if(!Nt((o?Pt(o):[])[0],t))return null;let e=o?Pt(o):[],n={},r=e[0],i=e=>(r.slots??[]).find(t=>t.name===e),a=i(`Leading-Slots`),s=(a?.children??[]).map(e=>G(e,t)).filter(Boolean);s[0]?.name===`IconButton`&&Ft.test(s[0].props.icon?.value??``)?s.shift():c.collapse=D(`none`);let u=z(s,{name:`Leading-Slots`,layout:a?.layout,source:a},t);u&&(n.leading={kind:`element`,node:It(u)});let d=r.props?.[`Nav-Center-Block`]===!1?null:i(`Center-Slots`),f=d?z((d.children??[]).map(e=>G(e,t)).filter(Boolean),{name:`Center-Slots`,layout:d.layout,source:d},t):null;f&&(n.center={kind:`element`,node:f});let p=i(`Trailing-Slots`),m=z(Rt(p?.children??[],t),{name:`Trailing-Slots`,layout:p?.layout,source:p},t);m&&(n.actions={kind:`element`,node:m});let h=e.slice(1);l[0]?.type===`FRAME`&&l[0].name===`Sections`&&(h.push(...l[0].children??[]),l=l.slice(1));let g=h.map(e=>It(G(e,t))).filter(Boolean),_=g[0]?.name===`PageHeader`?g.slice(1):g;g[0]?.name===`PageHeader`&&(n.main={kind:`element`,node:g[0]}),_.length&&(n.sections=Lt(_)),Object.keys(n).length&&(c.header={kind:`element`,node:{kind:`element`,name:`AppShellHeader`,props:n,children:[]}})}let d=[],f=[],p=l.find(e=>!e.absolute&&e.type!==`INSTANCE`&&e.type!==`TEXT`);if(p){let e=(p.children??[]).flatMap(e=>e.name===`Floating-Actions`?(d.push(e),[]):e.type===`SLOT`&&e.name===`Content`?e.children??[]:[e]).filter(e=>!e.absolute||(d.push(e),!1)),n=e.map(e=>G(e,t)).filter(Boolean),r=p.layout?.padding??[],i=p.layout?.paddingVar===`Margin-Comfortable`||p.layout?.paddingVar===`Spacing/Padding/Medium`&&r[3]===24,{padding:a,paddingVar:o,paddingVars:s,...c}=p.layout??{},l=i?{...p,layout:c}:p,u=i&&(p.layout?.gap??0)===8&&![`CENTER`,`MAX`].includes(p.layout?.counter);f=r.some(Boolean)&&!u?[Y({...l,children:e},n,t)]:n}let m=l.filter(e=>e!==p&&!(e.absolute&&d.push(e))&&l.indexOf(e)>l.indexOf(p)).map(e=>G(e,t)).filter(Boolean);if(f.push(...m),d.length){let{absolute:n,...r}=Vt(d[0]),i=G(r,t);i&&(c.floatingActions={kind:`element`,node:i}),d.length>1&&t.notes.push(`AppShell "${e.name}": ${d.length} layers sit outside the auto layout; the first is the floating action, the others are left out`)}return a&&(c.sidePanel={kind:`element`,node:G(a,t)}),{kind:`element`,name:`AppShell`,props:c,children:f}}var Ut=`Pattern/AppShell/Mobile`,Wt=`Action-Bar/Mobile`,Gt={Bar:{top:`bar`,nav:[`Top-Navigation`],content:[`Body`]},Band:{top:`band`,nav:[`Band`,`Top-Navigation`],content:[`Body`],hero:[`Band`]},"Band-Sheet":{top:`band-sheet`,nav:[`Stage`,`Top-Navigation`],content:[`Stage`,`Sheet`],hero:[`Stage`]},Media:{top:`media`,nav:[`Stage`,`Top-Navigation`],content:[`Stage`,`Sheet`],backdrop:[`Stage`]}},Kt={"Background/Support/Brand/Pale":`pale`,"Background/Support/Brand/Soft":`soft`,"Background/Accent/Solid/Default":`accent`},qt={"Background/Canvas/Alt":`alt`,"Background/Canvas/Flat":`flat`},Jt={default:`alt`,alt:`default`,flat:`default`},V=(e,t)=>{let n=Array.isArray(e)?e:e?[e]:[];return n.length===t.length&&t.every((e,t)=>n[t]===e)};function Yt(e,t){let n=e.nested??[],r=n.find(e=>e.path===`Actions`)?.props??{},i={};e.props?.Type===`Glass`&&(i.surface=D(`glass`));let a=r.Direction===`Horizontal`;a&&(i.direction=D(`horizontal`));let o=(e,r)=>{let i=n.find(t=>t.path===`Actions/Button[${e}]`);if(!i)return null;let a={},o=i.text??i.texts?.Label??i.texts?.Text;typeof o==`string`&&o&&(a.label=D(o));let s=typeof i.props?.Level==`string`?i.props.Level.toLowerCase():null;s&&s!==r&&(a.level=D(s));let c=i.props?.[`Leading-Icon`]===!0?i.props[`Leading-Icon-Src`]:null;return typeof c==`string`&&k(c,t.mapping)&&(a.startIcon={kind:`element`,node:{kind:`element`,name:`Icon`,props:{name:D(c),decorative:D(!0)},children:[]}}),a.label?{kind:`object`,fields:a}:null},[s,c]=r.Button===`Dual`?a?[o(1,`primary`),o(0,`tertiary`)]:[o(0,`primary`),o(1,`tertiary`)]:[o(0,`primary`),null];return s?(i.primaryAction=s,c&&(i.secondaryAction=c),{kind:`element`,name:`ActionBar`,props:i,children:[]}):(t.notes.push(`ActionBar "${e.name??Wt}": its button has no words, left out`),null)}function Xt(e,t){if(e.type!==`INSTANCE`||e.set?.name!==Ut)return null;let n=e.props??{},r=Gt[n.Top]??Gt.Bar,i={};r.top!==`bar`&&(i.mobileTop=D(r.top));let a=e.edits??[],o=e=>String(e??``).replace(/^Color\//,``),s=r.hero??r.backdrop,c=s&&r.top!==`media`?Kt[o(a.find(e=>e.fill&&V(e.layer,s))?.fill)]:void 0;c&&(i.band=D(c));let l=qt[o(e.fill)];if(l&&(i.canvas=D(l)),n[`Top-Navigation`]!==!1){let n=G(U(e,r.nav.join(`/`),r.nav,ue),t);if(n?.name===`TopNavigation`){let e=r.top===`bar`?Jt[l??`default`]:r.top===`media`?`liquid-overlay`:c===`accent`?`transparent-on-color`:`transparent`;n.props.type?.value===e&&delete n.props.type,i.topNavigation={kind:`element`,node:n}}else n&&t.notes.push(`AppShell "${e.name}": the Top-Navigation read as <${n.name}>, left out`)}if(n.Bottom===`Actions`){let n=Yt(U(e,`Action-Bar`,[`Action-Bar`],{name:Wt}),t);n&&(i.actionBar={kind:`element`,node:n})}else if(n.Bottom===`Tab-Bar`||n.Bottom===`Floating`){let r=G(U(e,`Bottom-Navigation`,[`Bottom-Navigation`],{name:n.Bottom===`Floating`?`Bottom-Navigation/Mobile/Floating`:`Bottom-Navigation/Mobile/Default`}),t);r?.name===`BottomNavigation`&&(i.bottomNavigation={kind:`element`,node:r})}let u=(t,n)=>(e.slots??[]).find(e=>e.name===t&&V(e.within,n));for(let[e,n]of[[`hero`,`Hero`],[`backdrop`,`Backdrop`]]){let o=r[e];if(!o||a.some(e=>e.visible===!1&&V(e.layer,[...o,n])))continue;let s=u(n,o),c=z((s?.children??[]).map(e=>G(e,t)).filter(Boolean),{name:n,layout:s?.layout,source:s},t);c&&(i[e]={kind:`element`,node:c})}let d=(u(`Content`,r.content)?.children??[]).map(e=>G(e,t)).filter(Boolean);return n[`Floating-Actions`]===!0&&t.notes.push(`AppShell "${e.name}": Floating-Actions on: the phone pattern's floating actions are not read yet`),{kind:`element`,name:`AppShell`,props:i,children:d}}var Zt=`Pattern/AppShell/Desktop`,Qt=`Patterns/Pages/Density-Medium`,H=`Patterns/Sidebar`;function U(e,t,n,r){let i=e.nested??[],a=i.find(e=>e.path===t)??{},o=`${t}/`;return{type:`INSTANCE`,name:a.name??t,set:a.set??r,props:a.props??{},...a.text===void 0?{}:{text:a.text},...a.texts?{texts:a.texts}:{},...a.topNav?{topNav:a.topNav}:{},nested:i.filter(e=>e.path.startsWith(o)).map(e=>({...e,path:e.path.slice(o.length)})),slots:(e.slots??[]).filter(e=>Array.isArray(e.within)&&n.every((t,n)=>e.within[n]===t)).map(e=>{let t=e.within.slice(n.length),{within:r,...i}=e;return t.length?{...i,within:t.length===1?t[0]:t}:i})}}var $t={Border:`border`,Borderless:`borderless`,Carved:`carved`,"Carved-Floating":`carved-floating`};function en(e){if(e?.type===`FRAME`&&e.composition===H){let t=(e.children??[]).filter(e=>e.visible!==!1);return t.length===1&&t[0].type===`INSTANCE`?{inner:t[0],props:e.compositionProps??{}}:null}if(e?.type!==`INSTANCE`||e.set?.name!==H)return null;let t=e.props??{},n=`Patterns/Density/Comfortable/Sidebar/${t.Expand===`No`?`No`:`Yes`}`,r=(e.edits??[]).filter(e=>e.visible===!1&&Array.isArray(e.layer)&&e.layer.length===2&&e.layer[0]===n).map(e=>e.layer[1]);return{inner:{...U(e,`Patterns`,[n],{name:`Side-Bar/Master/Basic`}),name:e.name===H?`Side-Bar/Master/Basic`:e.name,...r.length?{hide:r}:{}},props:t}}function tn(e){let t={};return $t[e.Theme]&&(t.theme=D($t[e.Theme])),e.Density===`Small`&&(t.density=D(`small`)),e.Shadow===`No`&&(e.Theme??`Default`)===`Default`&&(t.shadow=D(!1)),t}function nn(e){let t=e.set?.name===Qt;if(e.type!==`INSTANCE`||!t&&e.set?.name!==Zt)return null;let n=e.props??{},r=e.nested??[],i=e.slots??[],a=e=>Array.isArray(e.within)?e.within[0]:e.within,o=(t,n,r)=>U(e,t,n,r),s=t?H:`Sidebar`,c=t?`Patterns`:`Sidebar`,l=[];if(n.Sidebar!==!1){let t=i.find(e=>a(e)===s),n=t?t.within.slice(0,2):[s,`Patterns/Density/Comfortable/Sidebar/Yes`],u=(e.edits??[]).filter(e=>e.visible===!1&&Array.isArray(e.layer)&&e.layer.length===n.length+1&&n.every((t,n)=>e.layer[n]===t)).map(e=>e.layer[n.length]),d={...o(`${c}/Patterns`,n,{name:`Side-Bar/Master/Basic`}),...u.length?{hide:u}:{}};l.push({type:`FRAME`,name:H,composition:H,compositionProps:r.find(e=>e.path===c)?.props??{},layout:{mode:`VERTICAL`},children:[d]})}let{header:u,page:d,floating:f}=t?an(e):rn(e);return l.push({type:`FRAME`,name:`Main-Container`,layout:{mode:`VERTICAL`},children:[u,{type:`FRAME`,name:`Body`,layout:{mode:`VERTICAL`,padding:[0,0,0,0]},children:d??[]},...f?[{...f,absolute:{cx:`MAX`,cy:`MAX`}}]:[]]}),n[`Side-Panel`]&&l.push(o(`Side-Panel`,[`Side-Panel`],{name:`Side-Panel`})),{type:`FRAME`,id:e.id,key:e.key,name:e.name,layout:{mode:`HORIZONTAL`},children:l}}function rn(e){let t=(t,n)=>U(e,t.join(`/`),t,{name:n}),n=[`Main-Container`,`Header`],r=[`Floating-Item`,`Button/Icon-Main`];return{header:(e.edits??[]).some(e=>e.visible===!1&&V(e.layer,n))?{type:`FRAME`,name:`Header`,layout:{mode:`VERTICAL`},children:[]}:t(n,B),page:(e.slots??[]).find(e=>e.name===`Content`&&V(e.within,[`Main-Container`,`Body`]))?.children,floating:e.props?.[`Floating-Actions`]===!0&&(e.nested??[]).some(e=>e.path===r.join(`/`))?t(r,`Button/Icon-Main`):null}}function an(e){let t=e.slots??[],n=e=>Array.isArray(e.within)?e.within[0]:e.within,r=e=>t.find(t=>t.name===e&&n(t)!==H&&n(t)!==B),i=(e.nested??[]).find(e=>e.path===`Header/Dashboard`&&e.set?.name===B);return{header:i?{type:`INSTANCE`,name:B,set:i.set,props:i.props??{},slots:t.filter(e=>n(e)===B).map(({within:e,...t})=>({...t,...e.length>1?{within:e.slice(1)}:{}}))}:{type:`FRAME`,name:`Header/Dashboard`,layout:{mode:`VERTICAL`},children:(r(`Sections`)?.children??[]).map(({padding:e,paddingVars:t,...n})=>n)},page:r(`Content`)?.children,floating:r(`Floating-Item`)?.children?.[0]}}function on(e){if(e.type!==`FRAME`||e.composition!==Zt)return null;let t=(e.children??[]).find(e=>e.name===`Shell`&&e.type===`FRAME`);return t?{...t,id:e.id,key:e.key,name:e.name}:null}function sn(e,t){if(e.kind!==`element`||!g.has(e.name)||e.props[`data-name`]||t.nameGiven||t.type===`TEXT`&&e.name!==`Text`)return;let n=typeof t.name==`string`?t.name.trim():``;n&&n!==e.name&&n!==t.set?.name&&!m(n,e)&&(vt.has(e.name)&&vt.has(n)||Object.values(e.props).some(e=>e?.kind===`literal`&&e.value===n)||(e.props[p]={kind:`literal`,value:n}))}function cn(e,t,n){if(!t.nameGiven||e?.kind!==`element`)return;let r=e.name===`Stack`&&e.children?.length===1&&st.has(e.children[0].name)?e.children[0]:e;if(r.props[`data-name`]||ht.has(r.name))return;let i=typeof t.name==`string`?t.name.trim():``;i&&i!==r.name&&i!==t.set?.name&&(t.local&&i===n.local?.names.get(n.local.ids.get(t.local))||(r.props[p]=D(i)))}var W=new WeakMap,ln={characters:`data-prop-text`,visible:`data-prop-visible`,mainComponent:`data-prop-swap`};function un(e,t){if(e?.kind!==`element`)return;for(let[n,r]of Object.entries(t.propRefs??{}))ln[n]&&(e.props[ln[n]]=D(r));let n=t.slot??(t.type===`SLOT`?t.name:null);n&&(e.props[`data-prop-slot`]=D(n))}function G(e,t){let n=Cn(e,t);if(n&&e.type===`INSTANCE`&&!e.local&&v(n.name)){typeof e.opacity==`number`&&e.opacity<1&&(n.props.opacity=D(Math.round(e.opacity*100)));let t=T(e.blendMode,!0);t&&(n.props.blendMode=D(t))}if(un(n,e),Cr(n,e,t),n&&e.type===`INSTANCE`&&cn(n,e,t),n&&!n.id){let r=Z(e,t);r&&(n.id=r)}return n&&t.innerOf&&t.innerOf.set(e,n),n&&e.scrollBehavior===`FIXED`&&dn.has(n.name)&&!e.absolute?.free?n.props.sticky=D(e.absolute?.cy===`MAX`?`bottom`:`top`):n&&e.absolute&&(n=fn(n,e,t)),n&&e.scrollBehavior===`STICKY_SCROLLS`&&dn.has(n.name)&&!n.props.position&&(n.props.sticky=D(`top`)),n&&!W.has(n)&&W.set(n,e),n}var dn=new Set([`Stack`,`Grid`,`Box`,`Shape`]);function fn(e,t,n){let r=t.absolute,i=e.name===`Box`&&e.props.group?.value===!0;if(e.name===`Shape`||i||r.free&&[`Box`,`Stack`,`Grid`].includes(e.name)){let n=t.shape??{},i=(n.rotation??0)*Math.PI/180,a=n.w??r.w,o=e.props.type?.value===`line`||e.props.type?.value===`arrow`?0:n.h??r.h,s=n.flip===`horizontal`?-1:1,c={x:r.x+s*Math.cos(i)*(a/2)+o/2*Math.sin(i),y:r.y-s*Math.sin(i)*(a/2)+o/2*Math.cos(i)},l=Math.round((c.x-a/2)*100)/100,u=Math.round((c.y-o/2)*100)/100,d={MIN:`left`,MAX:`right`,CENTER:`center`,STRETCH:`left-right`,SCALE:`left-right`}[r.cx]??`left`,f={MIN:`top`,MAX:`bottom`,CENTER:`center`,STRETCH:`top-bottom`,SCALE:`top-bottom`}[r.cy]??`top`;return Object.assign(e.props,{position:D(`absolute`),...d===`left`?{}:{constraintX:D(d)},...f===`top`?{}:{constraintY:D(f)}}),(d===`left`||d===`left-right`)&&(e.props.insetLeft=D(l)),(d===`right`||d===`left-right`)&&(e.props.insetRight=D(Math.round((r.pw-l-a)*100)/100)),(f===`top`||f===`top-bottom`)&&(e.props.insetTop=D(u)),(f===`bottom`||f===`top-bottom`)&&(e.props.insetBottom=D(Math.round((r.ph-u-o)*100)/100)),e}let a={MIN:`left`,MAX:`right`,CENTER:`center`,STRETCH:`left-right`,SCALE:`left-right`}[r.cx]??`left`,o={MIN:`top`,MAX:`bottom`,CENTER:`center`,STRETCH:`top-bottom`,SCALE:`top-bottom`}[r.cy]??`top`;if(r.free){let i={position:D(`absolute`),...a===`left`?{}:{constraintX:D(a)},...o===`top`?{}:{constraintY:D(o)}},s=e=>Math.round(e*100)/100;return(a===`left`||a===`left-right`)&&(i.insetLeft=D(s(r.x))),(a===`right`||a===`left-right`)&&(i.insetRight=D(s(r.pw-r.x-r.w))),(o===`top`||o===`top-bottom`)&&(i.insetTop=D(s(r.y))),(o===`bottom`||o===`top-bottom`)&&(i.insetBottom=D(s(r.ph-r.y-r.h))),{kind:`element`,...Z(t,n,`place`)?{id:Z(t,n,`place`)}:{},name:`Box`,props:i,children:[e]}}let s={position:D(`absolute`),constraintX:D(a),constraintY:D(o)},c=[],l=(e,t)=>{let n=O(null,Math.max(0,t),w);n!==`none`&&(s[e]=D(n));let r=w.find(([,e])=>e===n)[0];Math.abs(r-t)>8&&c.push(`${e.slice(5).toLowerCase()} ${t} px`)};return(a===`left`||a===`left-right`)&&l(`insetLeft`,r.x),(a===`right`||a===`left-right`)&&l(`insetRight`,r.pw-r.x-r.w),(o===`top`||o===`top-bottom`)&&l(`insetTop`,r.y),(o===`bottom`||o===`top-bottom`)&&l(`insetBottom`,r.ph-r.y-r.h),c.length&&n.notes.push(`"${t.name??t.characters}" sits outside the auto layout; its ${c.join(`, `)} offset is no Zen step (the nearest is taken)`),e.name===`Stack`||e.name===`Grid`?(Object.assign(e.props,s),e):{kind:`element`,...Z(t,n,`place`)?{id:Z(t,n,`place`)}:{},name:`Stack`,props:s,children:[e]}}var pn=`How can I help you today?`;function mn(e,t){let n={},r=t=>(e.slots??[]).find(e=>e.name===t),i=(e,t)=>e.flatMap(e=>e.type===t?[e]:i(e.children??[],t)),a=e.texts&&!Array.isArray(e.texts)?e.texts[pn]:i(r(`AI-Say Hi`)?.children??[],`TEXT`)[0]?.characters;typeof a==`string`&&a!==pn&&(n.greeting=D(a));let o=e.props?.[`Suggestion-Chips`]===!1?[]:i(r(`Suggestions`)?.children??[],`INSTANCE`);o.length&&(n.suggestions={kind:`array`,items:o.map(e=>{let n={label:D(e.text??e.name??``)},r=e.props?.Theme===`Leading-Icon`?e.props?.[`Icon-Src`]??e.swapIcon:null;return typeof r==`string`&&k(r,t.mapping)&&(n.icon=D(r)),{kind:`object`,fields:n}})});let s=(e.nested??[]).find(e=>e.path===`AI`),c=[...t.mapping.sets.values()].find(e=>e.code===`AiChatField`),l=c?G({type:`INSTANCE`,name:`AI/Chat-Field`,set:{id:c.id,name:c.name},props:s?.props??{},...s?.texts?{texts:s.texts}:{},...s?.text?{text:s.text}:{}},t):null;return{kind:`element`,name:`AiChatBlock`,props:n,children:l?[l]:[]}}var hn=new WeakMap,gn={kind:`proto`,action:`toast`,args:[{title:`Open report`}]};function _n(e,t){let n=S(e,t.notes,`"${e.name}" (${e.set?.name})`);if(!n)return null;t.charts=(t.charts??0)+1;let r={kind:`element`,name:n.name,props:n.props,children:[]};return oe(e)||(hn.set(r,te(e)),(t.chartHeads??=new Set).add(r)),r}function vn(e,t,n,r,i){i.chartHeads?.delete(e);let a={title:D(t.title)};t.icon&&(k(t.icon,i.mapping)?a.icon=D(t.icon):i.notes.push(`${r}: its chart's Icon swaps in "${t.icon}", not a Zen icon (left out)`)),t.metricLabel&&(a.metricLabel=D(t.metricLabel)),t.value&&(a.value=D(t.value)),t.ranges&&(a.ranges={kind:`array`,items:t.ranges.map(e=>({kind:`object`,fields:{id:D(e.id),label:D(e.label)}}))}),t.range&&(a.range=D(t.range)),t.open&&(a.onOpen=gn);let{theme:o,color:s,surface:c,...l}=n;return o&&(o.kind!==`literal`||o.value!=="default")?a.theme=o:o||(a.theme=D(`shadow`)),s&&(a.color=s),c&&(a.surface=c),Object.keys(l).length&&i.notes.push(`${r}: ${Object.keys(l).join(`, `)} of its Card left out (ChartCard draws Card Medium)`),{kind:`element`,name:`ChartCard`,props:a,children:[e]}}var yn=new Map(Object.entries(o).map(([e,t])=>[t,e])),bn=new Map(Object.entries(c).map(([e,t])=>[t,e])),xn={"Corner-Radius/2XSmall":`2xs`,"Corner-Radius/XSmall":`xs`,"Corner-Radius/Small":`sm`,"Corner-Radius/Base":`md`,"Corner-Radius/Large":`lg`,"Corner-Radius/XLarge":`xl`,"Corner-Radius/2XLarge":`2xl`,"Corner-Radius/3XLarge":`3xl`,"Corner-Radius/Rounded":`full`},K=e=>Math.round(e*100)/100;function Sn(e,t){let n=e.shape,r=`"${e.name}"`,i=e.type===`LINE`&&typeof n.cap==`string`&&/ARROW/.test(n.cap)||e.type===`VECTOR`&&n.arrowLine===!0,a={RECTANGLE:`rectangle`,ELLIPSE:`ellipse`,LINE:i?`arrow`:`line`,POLYGON:`polygon`,STAR:`star`,VECTOR:i?`arrow`:`vector`,BOOLEAN_OPERATION:`boolean`}[e.type],o=a===`line`||a===`arrow`,c=a===`boolean`,f=a===`vector`||c,p=f?(n.paths??[]).map(e=>e.data).join(` `).trim():``;if(f&&!d(p))return t.notes.push(`${r}: its vector path is not one Zen reads (${p?`commands other than M / L / Q / C / Z`:`no path`}); left out`),null;let m={type:D(a),width:D(K(n.w))};o||(m.height=D(K(n.h))),c&&n.operation&&n.operation!==`UNION`&&(m.operation=D(String(n.operation).toLowerCase())),f&&(m.d=D(p),m.viewBox=D(`0 0 ${K(n.w)} ${K(n.h)}`),(n.paths??[]).some(e=>e.windingRule===`EVENODD`)&&(m.fillRule=D(`evenodd`)));let h=(e,n,i,a)=>{if(n==null){a!==`none`&&(m[e]=D(`none`));return}let o=i.get(n);o&&o!==a?m[e]=D(o):o||t.notes.push(`${r}: its ${e} ${n===`unbound`?`is no colour variable`:`variable ${n} is no Zen ${e===`fill`?`Background`:`Border`} colour`}; the default is kept`)},g=o?{props:{},note:null}:_e(n.imageFill,D);Object.assign(m,g.props),g.note&&t.notes.push(`${r}: ${g.note}`);let _=o?{props:{},notes:[]}:Ce(n.gradientFill,D);Object.assign(m,_.props);for(let e of _.notes)t.notes.push(`${r}: ${e}`);if(h(`fill`,o?null:n.fill,yn,o||f&&!c||n.imageFill||_.props.gradient?`none`:s),h(`stroke`,n.stroke,bn,o||f&&!c?l:`none`),n.stroke&&n.strokeWeight!==1&&(m.strokeWeight=D(K(n.strokeWeight))),n.stroke&&!o&&n.strokeAlign&&n.strokeAlign!==(f&&!c?`CENTER`:`INSIDE`)&&(m.strokeAlign=D(n.strokeAlign.toLowerCase())),a===`ellipse`&&n.arc){let e=u(n.arc);e.start&&(m.arcStart=D(K(e.start))),e.sweep<100&&(m.arcSweep=D(K(e.sweep))),e.ratio>0&&(m.arcRatio=D(K(e.ratio)))}if((a===`polygon`&&n.pointCount!==3||a===`star`&&n.pointCount!==5)&&(m.pointCount=D(n.pointCount)),a===`star`&&typeof n.innerRadius==`number`&&Math.abs(n.innerRadius*100-38.2)>.05&&(m.starRatio=D(K(n.innerRadius*100))),a===`rectangle`){let i=n.radiusVar?xn[n.radiusVar]:null;i?m.radius=D(i):n.radius&&t.notes.push(`${r}: its corner radius ${n.radius} px is no Corner-Radius variable; left square`);let a=n.smoothing??e.cornerSmoothing;typeof a==`number`&&a>0&&(m.cornerSmoothing=D(Math.round(a*100)))}return n.rotation&&(m.rotation=D(n.rotation)),n.flip&&(m.flip=D(n.flip)),typeof n.opacity==`number`&&n.opacity<1&&(m.opacity=D(Math.round(n.opacity*100))),T(n.blendMode,!1)&&(m.blendMode=D(T(n.blendMode,!1))),{kind:`element`,name:`Shape`,props:m,children:c?(e.children??[]).map(e=>G(e,t)).filter(e=>e?.name===`Shape`):[]}}function Cn(e,t){let{mapping:n,notes:r}=t;if(!e)return null;let i=Xt(e,t);if(i)return i;if(e.type===`INSTANCE`&&e.set?.name===Wt)return Yt(e,t);let a=nn(e)??on(e);if(a){let e=Ht(a,t);if(e)return e}let o=zt(e);if(o)return Bt(o,t).element;let s=en(e);if(s&&R(s.inner,t)===`Sidebar`){let e=Cn(s.inner,t);if(e?.name===`Sidebar`)return{...e,props:{...e.props,...tn(s.props)}}}if(e.shape)return Sn(e,t);if(bt.has(e.type))return t.drawings.push(e.name),null;if(e.type===`COMPONENT_SET`)return kn(e,t);if(e.type===`COMPONENT`)return An(e,t);if(e.type===`INSTANCE`&&e.local)return jn(e,t);if(e.type===`TABLE`)return at(e,t);if(e.type===`SHEET`)return ot(e,t);if(e.type===`TEXT`){let t={};e.textStyle&&e.textStyle!==`Body/Base/Regular`&&(!n.textStyles||n.textStyles.has(e.textStyle)?t.textStyle=D(e.textStyle):r.push(`Text "${e.name??e.characters}": text style "${e.textStyle}" is not a Zen text style`));let i=(e.characters??``).replace(/\u2028/g,` `),a={CENTER:`center`,RIGHT:`end`,JUSTIFIED:`justify`}[e.align];a&&(t.align=D(a)),e.tabular&&(t.tabularNumbers=D(!0));let o=/^(?:heading|h)\s?([1-6])$/i.exec(String(e.name??``).trim())?.[1];o&&(t.level=D(Number(o)),t.textStyle?.value===Ne[o]?delete t.textStyle:!t.textStyle&&e.textStyle===`Body/Base/Regular`&&(t.textStyle=D(`Body/Base/Regular`)));let s=j.get(String(e.fill??``).replace(/^Color\//,``));if(s&&s!==`strongest`&&(t.tone=D(s)),Array.isArray(e.segments)&&e.segments.length){let a=t.textStyle?.value??(o?Ne[o]:`Body/Base/Regular`),s=le(i,e.segments,{base:a,baseFill:e.fill??null,toneOf:e=>j.get(String(e).replace(/^Color\//,``))??null,known:e=>!n.textStyles||n.textStyles.has(e)});return s.notes.forEach(t=>r.push(`Text "${e.name??e.characters}": ${t}`)),{kind:`element`,name:o?`Heading`:`Text`,props:t,children:s.children}}return{kind:`element`,name:o?`Heading`:`Text`,props:t,children:[{kind:`text`,value:i}]}}if(e.type===`INSTANCE`){let i=e.set?.name??``;if(Ue[i])return{kind:`element`,name:Ue[i],props:Tt(e,t,{where:Ue[i]}),children:(e.subRows??[]).map(e=>G(e,t)).filter(Boolean)};if(i===`Primitives/Dashboard/Header/Action-Item`)return mt(e,t);if(i===`AI/Chat-Block/Pale`)return mn(e,t);if(i===ue.name)return hr(e,t);if(i===dr)return pr([e],null,t);if(i===`icon-media-file`)return{kind:`element`,name:`FileIcon`,props:{format:D(String(e.props?.Format??`doc`).toLowerCase()),...Jn(e)},children:[]};if(i===`Flag`&&e.props?.Name)return{kind:`element`,name:`Flag`,props:{name:D(e.props.Name),...Yn[e.sizeVar]?{size:D(Yn[e.sizeVar])}:{}},children:[]};if(i===er)return ur({...e,children:[e]},t);if(ae(e.set))return _n(e,t);if(me(e))return{kind:`element`,...pe(e,{notes:r,where:`"${e.name}" (Metric-Card)`}),children:[]};let a=e.set?n.sets.get(e.set.id)??n.sets.get(i):null;if(!a){if(k(i,n))return{kind:`element`,name:`Icon`,props:{name:D(i),...Jn(e)},children:[]};let a=[];for(let n of e.slots??[]){let r=(n.children??[]).map(e=>G(e,t)).filter(Boolean);if(!r.length)continue;let i=Y({name:n.name,layout:n.layout},r,t),o=Z(n,t);o&&(i.id=o),W.set(i,n);let s=n.parent&&e.rows?.[n.parent]?n.parent:null;s&&a.at(-1)?.row===s?a.at(-1).items.push(i):a.push({row:s,items:[i]})}let o=a.map(({row:n,items:r})=>{if(!n)return r;let i=Y({name:n,layout:e.rows[n]},r,t),a=Z({id:e.rowIds?.[n],key:e.rowKeys?.[n]},t);return a&&(i.id=a),i}).flat();return o.length?(r.push(`"${e.name}" (${i}) has no Zen component: what its ${e.slots.map(e=>e.name).join(`, `)} slots hold is kept in a Stack, its own layers are left out`),Y({name:e.name,layout:e.layout},o,t)):(r.push(`"${e.name}" (${i||`no main component`}) has no Zen component: left out`),null)}let o=`${a.code} "${e.name}"`,s=A(e,a,n,r,o);if(ht.has(a.code)){let t=e.name&&!e.name.includes(`/`)&&e.name!==a.code&&e.name!==i?e.name:null,n=typeof s.icon?.value==`string`?s.icon.value:null;(t||n)&&(s[`aria-label`]=D(t??I(n))),!t&&n&&r.push(`${o}: its aria-label "${I(n)}" comes from its icon (Figma has no name for it)`)}let c=!n.apiProps[a.code]||n.apiProps[a.code].has(`children`);typeof e.fixedWidth==`number`&&n.apiProps[a.code]?.has(`width`)&&!s.width&&(s.width=D(e.fixedWidth));let{handled:l,children:u}=a.code===`DashboardHeader`?ft(e,s,t):{handled:new Set,children:!1},d={slots:new Set,nested:new Set};a.code===`ListItem`&&Fe(e,s,t,d),Ie.has(a.code)&&Le(e,s,d),Re.has(a.code)&&ze(e,s,d),a.code===`DockIcon`&&e.props?.Theme===`Emoji`&&typeof e.text==`string`&&e.text.trim()&&(s.emoji=D(e.text.trim()),delete s.icon);let f=n.dataSlots?.[a.code]??[],p=Ve[a.code]??{},m=[],h=t.ids;t.ids=new Set;let g=a.code===`Sidebar`&&e.props?.Expand===`No`;if(g&&(s.collapsed=D(!0)),a.code===`IconButton`&&s.level?.kind===`literal`&&s.level.value===({flat:`primary`,overlay:`accent`}[s.appearance?.value]??`tertiary`)&&delete s.level,a.code===`Sidebar`)for(let t of e.slots??[])t.name=Be[t.name]??t.name;for(let n of e.slots??[]){if(l.has(n.name)||d.slots.has(n.name)||n.within)continue;if(u){m.push(n);continue}let r=f.find(e=>e.name===n.name);if(r){let{value:i,selected:c}=At(n,r,t,o,g);s[r.prop]=i,a.code===`Segmented`&&n.fillW&&(s.fullWidth=D(!0)),c&&We[a.code]&&(s[We[a.code]]=D(c));let l=L(n.children??[])[0]?.props??{};(a.code===`Tabs`||a.code===`Segmented`)&&l.Size===`Small`&&(s.size=D(`sm`)),a.code===`Segmented`&&l.Level&&l.Level!==`Secondary`&&(s.level=D(l.Level.toLowerCase())),a.code===`Breadcrumbs`&&Dt(L(n.children??[]),s),a.code===`BottomNavigation`&&Et(L(n.children??[]),s,e.set?.name??``,t);continue}if(p[n.name]){let e=jt(a.code===`Sidebar`&&n.name===`Header-Content`?He(n,t,o):n,t);e&&(s[p[n.name]]={kind:`element`,node:e});continue}m.push(n)}if(t.ids=h,Ge[a.code]&&typeof e.text==`string`&&e.text&&!s[Ge[a.code]]&&(s[Ge[a.code]]=D(e.text)),a.code===`UploaderFileItem`){let t=e.props??{},n=String(t[`✏️ Name`]??e.text??`File`),r=String(t.State??`Uploaded`).toLowerCase(),i=r===`alert`?(e.nested??[]).find(e=>e.path===`Help-Text`)?.text:t[`✏️ Additional Caption`],a=(e.nested??[]).find(e=>e.path===`Progress-Bar`)?.props?.Progress,o={id:D(P(n)),name:D(n)};t[`✏️ Size`]&&(o.size=D(String(t[`✏️ Size`]))),r!==`uploaded`&&(o.state=D(r)),i&&(r===`alert`||r===`uploading`)&&(o[r===`alert`?`error`:`caption`]=D(String(i))),r===`uploading`&&a&&(o.progress=D({None:0,Low:25,Medium:50,Good:80,Done:100}[a]??0)),s.file={kind:`object`,fields:o}}a.code===`ChatMessage`&&X(e,`Message`)&&(s.children=D(X(e,`Message`)));let _=s.children&&!e.slots?.some(e=>!e.within)?[{kind:`text`,value:s.children.value}]:[],v=m.flatMap(e=>e.children??[]);if(v.length&&c?_=v.map(e=>G(e,t)).filter(Boolean):v.length&&r.push(`${o}: what its ${m.map(e=>e.name).join(`, `)} slot holds is left out (the component takes no content)`),delete s.children,a.code===`PropertyField`){if(!s.label&&typeof e.props?.Label==`string`){let t={...s};for(let e of Object.keys(s))delete s[e];Object.assign(s,{label:D(e.props.Label)},t)}let t=xe(e,D);_=[t.element];for(let e of t.notes)r.push(`${o}: ${e}`)}if(a.code===`BadgeStatus`){let t=ee(e,`Leading`);t!==null&&(s.progress=D(t));let n=Se[s.status?.value??`to-do`];_.length===1&&_[0].kind===`text`&&_[0].value===n&&(_=[])}let y={};if(a.code===`DatePickerSheet`){s.open=D(!0),/^Multiple/.test(e.props?.Variant??``)&&(s.selectionMode=D(`range`));let t=(e.nested??[]).find(e=>e.path.split(`/`).pop()===`Main-Heading-Text`),n=t?.texts?.[`Header-Text`]??t?.text;n&&!Te.has(n)&&(s.title=D(n))}a.code===`ChatMessage`&&cr(e,s,t);let b=a.code===`Avatar`&&s.status?.value===!0?(e.nested??[]).find(e=>e.path===`Status`):null,x=String(b?.props?.Status??``).toLowerCase();[`disabled`,`pending`,`inactive`].includes(x)&&(s.status=D(x));let S=Xn.test(i);S&&$n(e,s,t);let C=e=>d.nested.has(e)||a.code===`Avatar`&&e.path===`Status`||a.code===`UploaderFileItem`||a.code===`DatePickerSheet`||a.code===`PropertyField`&&/^Value(\/|$)/.test(e.path)||a.code===`ChatMessage`&&(ir(e)||/^Bubble(\/|$)/.test(e.path))||S&&/^(Trend|Metric-Icon)(\/|$)/.test(e.path);for(let t of(e.nested??[]).filter(e=>!C(e))){let e=t.set?n.sets.get(t.set.id)??n.sets.get(t.set.name):null;if(!e){r.push(`${o} › ${t.path}: ${t.set?.name??`?`} has no Zen component`);continue}let i=ut(a.code,t.path),s=A(t,e,n,r,`${a.code} › ${i}`);Object.keys(s).length&&(y[i]={kind:`object`,fields:s})}let te=a.code===`Card`&&e.props?.[`Sub-Action`]===!0;if(te){let e=y[`Sub-Action`],t=e?.fields.icon?.kind===`literal`?e.fields.icon.value:void 0,n={appearance:[`flat`],level:[`secondary`],size:[`sm`,`small`]};if(e){delete e.fields.icon;for(let[t,r]of Object.entries(n))e.fields[t]?.kind===`literal`&&r.includes(e.fields[t].value)&&delete e.fields[t];Object.keys(e.fields).length||delete y[`Sub-Action`]}s.subAction=ie(t)}Object.keys(y).length&&(s.overrides={kind:`object`,fields:y});for(let t of new Set((e.nested??[]).filter(e=>!C(e)).map(e=>e.path.split(`/`)[0])))te&&t===`Sub-Action`||e.props?.[t]===!0&&!a.toggles?.some(e=>e.label===t)&&r.push(`${o}: ${t} shows in Figma; set it on the ${a.code} in the Studio (its overrides apply once it is there)`);let ne=_.length===1&&_[0].kind===`element`&&_[0].name===`Metric`?_[0]:null;if(a.code===`Card`&&ne&&Object.keys(s).every(e=>e===`theme`||e===`color`))return{kind:`element`,name:`MetricCard`,props:{...ne.props,...s},children:[]};let re=a.code===`Card`&&_.length===1?hn.get(_[0]):void 0;if(re)return vn(_[0],re,s,o,t);if(a.code===`DashboardHeader`&&s.type?.value===`main`){let{type:e,subheading:t,...n}=s;return{kind:`element`,name:`PageHeader`,props:{...n,...t?{description:t}:{}},children:[]}}let oe={kind:`element`,name:S?`Metric`:a.code,props:s,children:_};return st.has(a.code)&&e.layout?.padding?.some(Boolean)?ct(oe,e,t):oe}if((e.children??[]).some(e=>e.type===`INSTANCE`&&e.set?.name===er))return ur(e,t);let[c,l]=e.children??[];if(e.children?.length===2&&R(c,t)===`ChatMessage`&&l.set?.name===tr)return lr(G(c,t),l,t);let u=e.children??[];if(u.length&&u.every(e=>e.type===`INSTANCE`&&e.set?.name===dr))return pr(u,e.name,t);let d=Ht(e,t);if(d)return d;let f=(e.layout?.mode===`GRID`?[...e.children??[]].sort((e,t)=>(e.cell?.row??0)-(t.cell?.row??0)||(e.cell?.col??0)-(t.cell?.col??0)):e.children??[]).map(e=>G(e,t)).filter(Boolean);if(e.children?.length&&!f.length)return null;if(e.type===`GROUP`){let{opacity:n,blendMode:r}=Wn(e,t);return{kind:`element`,name:`Box`,props:{group:D(!0),...In(e,t),width:D(K(e.width)),height:D(K(e.height)),...n?{opacity:n}:{},...r?{blendMode:r}:{}},children:f}}return Y(e,f,t)}var wn={TEXT:`text`,BOOLEAN:`boolean`,INSTANCE_SWAP:`swap`,SLOT:`slot`},q=e=>({kind:`object`,fields:Object.fromEntries(Object.entries(e).map(([e,t])=>[e,D(t)]))}),J=(e,t)=>typeof e==`string`&&t.local.ids.has(e)?t.local.ids.get(e):e;function Tn(e){let t=new Map,n=new Map,r=new Map,i=new Map,a=new Map,o=new Map,s=new Set,c=(e,l)=>{if(e&&typeof e==`object`){if(e.type===`COMPONENT_SET`||e.type===`COMPONENT`){let c=F((typeof e.local==`string`&&e.local&&!/^I?\d+:\d+/.test(e.local)?e.local:null)??P(l?`${l.name??``} ${e.name??``}`:e.name??`component`),s);for(let n of[e.local,e.id])typeof n==`string`&&n&&t.set(n,c);e.type===`COMPONENT_SET`&&(r.set(c,e.children?.find(e=>e.type===`COMPONENT`)??null),a.set(c,(e.children??[]).filter(e=>e.type===`COMPONENT`))),e.type===`COMPONENT`&&i.set(c,e),o.set(c,l?l.name??c:e.name??c),l||n.set(c,Object.fromEntries((e.properties??[]).filter(e=>e.default!==void 0).map(e=>[e.name,e.default])))}for(let t of e.children??[])c(t,e.type===`COMPONENT_SET`?e:null);for(let t of e.slots??[])for(let e of t.children??[])c(e,null)}};return c(e,null),{ids:t,defaults:n,firstVariant:r,specs:i,variants:a,names:o}}var En=e=>({...typeof e.description==`string`&&e.description?{description:D(e.description)}:{},...typeof e.link==`string`&&e.link?{link:D(e.link)}:{}});function Dn(e,t){let n={};for(let r of e??[]){let e=wn[r.type];if(!e)continue;let i={type:D(e)};r.default!==void 0&&(i.default=D(J(r.default,t))),r.preferred?.length&&(i.preferred={kind:`array`,items:r.preferred.map(e=>D(J(e,t)))}),n[r.name]={kind:`object`,fields:i}}return Object.keys(n).length?{kind:`object`,fields:n}:null}var On=e=>e.variant??Object.fromEntries(String(e.name??``).split(`,`).map(e=>e.split(`=`).map(e=>e.trim())).filter(e=>e.length===2&&e[0]));function kn(e,t){let n=J(e.local??e.id,t),r={id:D(n),name:D(e.name??n),...En(e)},i=Dn(e.properties,t);return i&&(r.properties=i),{kind:`element`,name:`ComponentSet`,props:r,children:(e.children??[]).filter(e=>e.type===`COMPONENT`).map(e=>(e.variant??=On(e),G(e,t))).filter(Boolean)}}function An(e,t){let n=J(e.local??e.id,t),r={id:D(n)};if(e.variant)r.variant=q(e.variant);else{r.name=D(e.name??n);let i=Dn(e.properties,t);i&&(r.properties=i)}Object.assign(r,En(e));let i=e.children?.length===1&&!e.fill&&!e.stroke&&!e.layout?.padding?.some(Boolean)?G(e.children[0],t):Y({...e,type:`FRAME`},(e.children??[]).map(e=>G(e,t)).filter(Boolean),t);return{kind:`element`,name:`Component`,props:r,children:i?[i]:[]}}function jn(e,t){if(typeof e.page==`string`&&e.page){let t={of:D(e.local),page:D(e.page)};return e.variant&&Object.keys(e.variant).length&&(t.variant=q(e.variant)),e.props&&Object.keys(e.props).length&&(t.props=q(e.props)),{kind:`element`,name:`Use`,props:t,children:[]}}let n=J(e.local,t);if(!t.local.ids.has(e.local))return t.notes.push(`${e.name??`Instance`}: an instance of a component that is not on this page (left out)`),null;let r={of:D(n)},i=t.local.firstVariant.get(n),a=e.variant??{};Object.keys(a).length&&(!i||Object.entries(a).some(([e,t])=>On(i)[e]!==t))&&(r.variant=q(a));let o=t.local.defaults.get(n)??{},s=Object.fromEntries(Object.entries(e.props??{}).map(([e,n])=>[e,J(n,t)]).filter(([e,t])=>o[e]!==t));Object.keys(s).length&&(r.props=q(s));let c={};for(let n of Array.isArray(e.slots)?e.slots:[]){let e=(n.children??[]).map(e=>G(e,t)).filter(Boolean);e.length&&(c[n.name]=e.length===1?{kind:`element`,node:e[0]}:{kind:`fragment`,children:e})}Object.keys(c).length&&(r.slots={kind:`object`,fields:c});let l={kind:`element`,name:`Use`,props:r,children:[]};return Array.isArray(e.layerOverrides)&&e.layerOverrides.length&&(t.pendingOverrides??=[]).push({element:l,node:e,of:n}),l}function Mn(e,t,n){let r=n.local.variants.get(e);if(!r)return n.local.specs.get(e)??null;let i=Object.entries(t??{});return r.find(e=>i.every(([t,n])=>On(e)[t]===n))??r[0]??null}function Nn(e,t,n,r){let i=n.innerOf.get(e)?.children?.find(e=>e.kind===`element`);if(!i)return;let a=y(i,e=>n.local.names.get(e.props.of?.value)??null),o=e;for(let e=0;e<t.length;e++){if(o=o?.children?.[t[e]],!o)return;if(o.type===`INSTANCE`&&e<t.length-1){let i=a.get(n.innerOf.get(o)),s=t.slice(0,e+1),c=i===void 0?null:Mn(o.local,{...o.variant??{},...r(s)??{}},n),l=c?Nn(c,t.slice(e+1),n,e=>r([...s,...e])):void 0;return l===void 0?void 0:{path:`${i}/${l.path}`,target:l.target}}}let s=a.get(n.innerOf.get(o));return s===void 0?void 0:{path:s,target:o}}function Pn(e,t,n,r,i){let a=A({props:e.props??{},text:e.text},n,r.mapping,[],i),o=A({props:{...e.props??{},...t.props??{}},text:typeof t.text==`string`?t.text:e.text},n,r.mapping,r.notes,i),s={};for(let[e,t]of Object.entries(o))JSON.stringify(a[e])!==JSON.stringify(t)&&(s[e]=t);for(let e of Object.keys(a)){let t=r.mapping.apiProps[n.code]?.get(e);!(e in o)&&t!==void 0&&(s[e]=D(t))}return s}function Fn(e){for(let{element:t,node:n,of:r}of e.pendingOverrides??[]){let i=Mn(r,n.variant,e);if(!(i?e.innerOf.get(i):null)?.children?.find(e=>e.kind===`element`)){e.notes.push(`${n.name??`Instance`}: its overrides are left out (its main is not on the page)`);continue}let a=e=>n.layerOverrides.find(t=>(t.at??[]).join(`.`)===e.join(`.`))?.variant??null,o={};for(let t of n.layerOverrides){let r=Nn(i,t.at??[],e,a);if(r===void 0){e.notes.push(`${n.name??`Instance`}: an override of a layer at ${(t.at??[]).join(`.`)} is left out (not a layer of its main on the page)`);continue}let{path:s,target:c}=r,l={...o[s]?.fields??{}};if(c.type===`INSTANCE`&&!c.local&&c.set){let r=`${n.name??`Instance`} › ${s}`,i=e.mapping.sets.get(c.set.id)??e.mapping.sets.get(c.set.name);t.visible===!1&&(l.hidden=D(!0));let a=t.props||typeof t.text==`string`||t.nested?.length;!i&&a&&e.notes.push(`${r}: ${c.set.name} has no Zen component (its other overrides are left out)`),i&&(t.props||typeof t.text==`string`)&&Object.assign(l,Pn(c,t,i,e,r)),Object.keys(l).length&&(o[s]={kind:`object`,fields:l});for(let n of i?t.nested??[]:[]){let t=n.set?e.mapping.sets.get(n.set.id)??e.mapping.sets.get(n.set.name):null;if(!t){e.notes.push(`${r} › ${n.path}: ${n.set?.name??`?`} has no Zen component`);continue}let i=A(n,t,e.mapping,e.notes,`${r} › ${n.path}`),a=`${s}/${n.path}`;Object.keys(i).length&&(o[a]={kind:`object`,fields:{...o[a]?.fields??{},...i}})}continue}typeof t.characters==`string`&&(l.children=D(t.characters)),t.visible===!1&&(l.hidden=D(!0));let u=typeof t.fill==`string`?j.get(t.fill.replace(/^Color\//,``)):void 0;u&&(l.tone=D(u));for(let[e,n]of Object.entries(t.variant??{}))l[`variant.${e}`]=D(n);for(let[n,r]of Object.entries(t.props??{}))l[`props.${n}`]=D(J(r,e));Object.keys(l).length&&(o[s]={kind:`object`,fields:l})}Object.keys(o).length&&(t.props.overrides={kind:`object`,fields:o})}}function In(e,t){let n=(e.children??[]).findIndex(e=>e.isMask);return n<0?{}:n>0?(t.notes.push(`"${e.name}": its mask is not its bottom layer; left unmasked (Use as mask on the layers it masks)`),{}):{mask:D(!0)}}function Ln(e,t,n){let r=t?.span??1,i=t?.rowSpan??1;if(r<=1&&i<=1)return e;let a={...r>1?{span:D(r>=n?`full`:r)}:{},...i>1?{rowSpan:D(i)}:{}};return e.kind===`element`&&_.includes(e.name)?{...e,props:{...e.props,...a}}:{kind:`element`,name:`Box`,props:a,children:[e]}}function Y(e,t,n){if(e.name===`AiChatBlock`&&t.length===1&&t[0].name===`AiChatBlock`)return t[0];let r={},i=e.layout;(i||!e.fixed)&&(e.children??[]).some(e=>e.isMask)&&n.notes.push(`"${e.name}": a mask in an auto layout frame is left out; its mask layer draws (Use as mask on a group)`);let a=t.map(e=>W.get(e)),o=a.length&&a.every(e=>e?.minW&&e.minW===a[0].minW)&&(i?.mode===`HORIZONTAL`&&i.wrap&&a.every(e=>e.fillW)||i?.mode===`GRID`)?a[0].minW:null;if(o){let e=O(i.gapVar,i.gap??0,ge);return{kind:`element`,name:`Grid`,props:{...o===240?{}:{minColumnWidth:D(o)},...e===`md`?{}:{gap:D(e)}},children:t}}let s=i?.mode===`GRID`;if(!i&&e.fixed){let r=Wn(e,n);return{kind:`element`,name:`Box`,props:{...In(e,n),width:D(e.fixed.w),height:D(e.fixed.h),...r,...e.clip?{clip:D(!0)}:{}},children:t}}if(!s&&i?.mode!==`HORIZONTAL`&&t.length&&t.every(e=>e.name===`ListItem`)&&!e.fill&&!e.scroll)return{kind:`element`,name:`List`,props:{},children:t};if(s){let a=i.grid?.columns,o=(e.children??[]).map(e=>e.cell).filter(Boolean),s=new Set(o.map(e=>e.span)),c=o.some(e=>(e.rowSpan??1)>1);if(o.length&&s.size===1&&[...s][0]>1&&!c){let t=[...s][0],r=Math.max(...o.map(e=>e.col+e.span))-Math.min(...o.map(e=>e.col)),i=Math.max(1,Math.round(r/t));n.notes.push(`Grid "${e.name}": in Figma its ${o.length} layers span ${t} of ${a} columns each, ${i} to a row; the Grid takes ${i} columns`),a=i}else if(o.length&&(s.size>1||c)){let r=e=>W.get(e)?.cell;t=t.map(e=>Ln(e,r(e),a));let i=[...o].sort((e,t)=>e.row-t.row||e.col-t.col);b(i.map(e=>({span:e.span,rowSpan:e.rowSpan})),a).cells.some((e,t)=>e.row!==i[t].row||e.col!==i[t].col)&&n.notes.push(`Grid "${e.name}": in Figma some layers sit apart from their reading order; the Studio places them one after another`)}a>1&&(r.columns=D(a))}if(i){let a=i.mode===`HORIZONTAL`;a&&(r.direction=D(`row`));let o=O(i.gapVar,i.gap??0,ge);o!==`md`&&(o!==`none`||t.length>1)&&(r.gap=D(o));let c=ge.find(([,e])=>e===o)?.[0];!i.gapVar&&typeof i.gap==`number`&&Math.abs(c-i.gap)>8&&n.notes.push(`Frame "${e.name}": gap ${i.gap} px is no Zen step; the Stack takes ${o} (${c} px)`);let[l=0,u=0,d=0,f=0]=i.padding??[],p=(e,t,n)=>{let i=O(n,t,w);i!==`none`&&(r[e]=D(i))};if(l===d&&f===u&&l===f?p(`padding`,l,i.paddingVar):l===d&&f===u?(p(`paddingX`,f),p(`paddingY`,l)):(p(`padding`,Math.max(l,u,d,f),i.paddingVar),n.notes.push(`Frame "${e.name}": padding ${[l,u,d,f].join(`/`)} differs by side; the Stack takes ${Math.max(l,u,d,f)}`)),!s){let o=t.map(e=>W.get(e)),s=e=>a?e?.fillH:e?.fillW,c=e=>a?e?.fillW:e?.fillH,l=i.counter&&i.counter!==`MIN`&&o.some(e=>e?.maxW),u=t.length>0&&o.every(s)&&!l?`stretch`:{MIN:`start`,CENTER:`center`,MAX:`end`,BASELINE:`baseline`}[i.counter??`MIN`];u!==(a?`center`:`stretch`)&&(u!==`start`||a)&&(r.align=D(u));let d=a?u!==`stretch`:!!r.align,f={CENTER:`center`,MAX:`end`,SPACE_BETWEEN:`between`}[i.primary];f&&(r.justify=D(f)),i.wrap&&(r.wrap=D(!0)),t.forEach((e,t)=>{_t.has(e.name)&&(o[t]?.minW&&(e.props.minWidth=D(o[t].minW)),o[t]?.maxW&&(e.props.maxWidth=D(o[t].maxW))),vt.has(e.name)&&(o[t]?.maxW&&(e.props.maxWidth=D(o[t].maxW)),o[t]?.maxH&&(e.props.maxHeight=D(o[t].maxH))),gt.has(e.name)&&(c(o[t])&&(e.props[a?`width`:`height`]=D(`fill`)),s(o[t])&&d&&(e.props[a?`height`:`width`]=D(`fill`)))}),a&&t.length>1&&t.forEach((r,i)=>{if(r.kind!==`element`||r.name!==`Search`||r.props.shape?.value===`rounded`)return;let a=o[i]?.fixedWidth,s=typeof a==`number`&&a<=yt;typeof a==`number`&&!s&&n.notes.push(`Search in "${e.name}": ${a} px wide in Figma; a toolbar Search is at most ${yt}, so the page caps it`),t[i]={kind:`element`,name:`Box`,props:s?{width:D(a)}:{width:D(`fill`),maxWidth:D(yt)},children:[r]}})}}else t.length>1&&n.notes.push(`Frame "${e.name}" has no auto layout: its layers are stacked in order`);let c={VERTICAL:`y`,HORIZONTAL:`x`,BOTH:`y`}[e.scroll];e.scroll===`BOTH`&&n.notes.push(`Frame "${e.name}" scrolls both ways in Figma; the page scrolls it vertically`),e.clip&&!c&&(r.clip=D(!0));let l=Wn(e,n);if(c&&s)return{kind:`element`,name:`Box`,props:{scroll:D(c),...l},children:[{kind:`element`,name:`Grid`,props:r,children:t}]};c&&(r.scroll=D(c));let u=Hn(e.modes);if(u&&(r.modes=u),!s&&(l.surface||l.border)&&!Object.keys(r).some(e=>!Rn.has(e)&&e!==`gap`)&&(t.length<=1||r.gap?.value===`none`)){let{gap:e,...n}=r;return{kind:`element`,name:`Box`,props:{...l,...n},children:t}}return{kind:`element`,name:s?`Grid`:`Stack`,props:{...r,...l},children:t}}var Rn=new Set([`padding`,`paddingX`,`paddingY`,`clip`,`scroll`,`modes`]),zn={"Mode Colors (Semantic)":`theme`,"Component Theme":`componentTheme`,"Component Size":`density`,"Corner Radius":`radius`,"Emphasis Level":`emphasis`,"Breakpoint & Grids":`breakpoint`,"Typography Configuration":`typography`,"Base Colors (Project)":`brand`},Bn=new Set(Object.values(zn)),Vn=e=>e.replace(/([a-z0-9])([A-Z])/g,`$1-$2`).replace(/[^a-zA-Z0-9]+/g,`-`).replace(/^-|-$/g,``).toLowerCase();function Hn(e){if(!e||typeof e!=`object`)return null;let t=Object.fromEntries(Object.entries(e).flatMap(([e,t])=>typeof t==`string`?zn[e]?[[zn[e],D(Vn(t))]]:Bn.has(e)?[[e,D(t)]]:[]:[]));return Object.keys(t).length?{kind:`object`,fields:t}:null}var Un={"Border/Neutral/Pale/Default":`pale`,"Border/Neutral/Subtle/Default":`subtle`};function Wn(e,t){let n={},r=`Frame "${e.name}"`,i=Kn[String(e.fill??``).replace(/^Color\//,``)];i?n.surface=D(i):e.fill&&t.notes.push(`${r}: its fill ${e.fill} is no Color/Background variable; left without a fill`);let a=_e(e.imageFill,D);Object.assign(n,a.props),a.note&&t.notes.push(`${r}: ${a.note}`);let o=Ce(e.gradientFill,D);Object.assign(n,o.props);for(let e of o.notes)t.notes.push(`${r}: ${e}`);if(e.stroke){let i=Un[String(e.stroke).replace(/^Color\//,``)],a=typeof e.strokeWeight==`number`?e.strokeWeight:1,o=e.strokeWeights??[`top`,`right`,`bottom`,`left`].map(t=>!e.strokeSides||e.strokeSides===t?a:0),s=o.map((e,t)=>e>0?t:-1).filter(e=>e>=0);if(!i)t.notes.push(`${r}: its stroke ${e.stroke===`unbound`?`is no colour variable`:e.stroke} is no Zen frame border (Border/Neutral/Pale or Subtle); left without a stroke`);else if(s.length){n.border=D(i);let a=Math.max(...s.map(e=>o[e]));a!==1&&(n.borderWeight=D(Math.round(a*100)/100)),s.length===1?n.borderSides=D([`top`,`right`,`bottom`,`left`][s[0]]):s.length<4&&t.notes.push(`${r}: its stroke draws ${s.length} sides; Zen draws all four or one`),Array.isArray(e.dash)&&e.dash.length&&(i===`subtle`?n.borderStyle=D(`dashed`):t.notes.push(`${r}: a dashed Pale stroke; dashed borders are Subtle in Zen, so it is solid`))}}let s=Array.isArray(e.radii)?e.radii:typeof e.radius==`number`&&e.radius>0?[0,1,2,3].map(()=>e.radius):null,c=Array.isArray(e.radiiVars)?e.radiiVars:[0,1,2,3].map(()=>e.radiusVar??null);if(s){let e=s.map((e,t)=>e>0?xn[c[t]??``]??null:`none`);if(e.some(e=>e===null))t.notes.push(`${r}: a corner radius (${s.join(` / `)} px) is no Corner-Radius variable; left square`);else{let t=[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map).entries()].sort((e,t)=>t[1]-e[1])[0][0];t!==`none`&&(n.radius=D(t)),[`radiusTopLeft`,`radiusTopRight`,`radiusBottomRight`,`radiusBottomLeft`].forEach((r,i)=>{e[i]!==t&&(n[r]=D(e[i]))})}}return typeof e.cornerSmoothing==`number`&&e.cornerSmoothing>0&&(n.cornerSmoothing=D(Math.round(e.cornerSmoothing*100))),e.effectStyle&&(Gn.has(e.effectStyle)?n.effectStyle=D(e.effectStyle):t.notes.push(`${r}: its effect style ${e.effectStyle} is not one a frame takes; left out`)),typeof e.opacity==`number`&&e.opacity<1&&(n.opacity=D(Math.round(e.opacity*100))),T(e.blendMode,!0)&&(n.blendMode=D(T(e.blendMode,!0))),e.rotation&&(n.rotation=D(e.rotation)),e.flip&&(n.flip=D(e.flip)),n}var Gn=new Set([`Shadow/Bottom/Level-1`,`Shadow/Bottom/Level-2`,`Shadow/Bottom/Level-3`,`Shadow/Bottom/Level-4`,`Shadow/Top/Level-1`,`Shadow/Top/Level-2`,`Shadow/Top/Level-3`,`Shadow/Top/Level-4`,`Effect/Overlay`]),Kn=re,qn={"2XSmall":`2xs`,XSmall:`xs`,Small:`sm`,Medium:`md`,Large:`lg`,XLarge:`xl`,"2XLarge":`2xl`,"3XLarge":`3xl`},Jn=e=>{let t=/^Element-Size\/Popular\/(.+)$/.exec(e.sizeVar??``)?.[1];return qn[t]?{size:D(qn[t])}:typeof e.size==`number`?{size:D(e.size)}:{}},Yn={"Image-Size/3XSmall":`small`,"Image-Size/Small":`large`},Xn=/^Primitives\/Metric\/Metric-Inline\//,Zn={Positive:`positive`,Negative:`negative`,Normal:`normal`},Qn={Green:`positive`,Red:`negative`,Neutral:`normal`};function $n(e,t,n){let r=X(e,`Label`),i=X(e,`Metric-Number`);r&&e.props?.[`Metric-Title`]!==!1&&(t.label=D(r)),i&&(t.value=D(i));let a=e.props?.Trend===!0?(e.nested??[]).find(e=>e.path===`Trend`):null,o=e.props?.Trend===!0?(e.nested??[]).find(e=>e.path===`Trend/Badge`||e.path===`Trend/Normal`):null,s=e.props?.Trend===!0?a?.texts?.[`Sub-Label`]??(Array.isArray(e.texts)?e.texts.find(e=>e.name===`Sub-Label`&&e.path===`Trend`)?.characters:void 0):void 0;if(a||o||s){let e={direction:D(Zn[a?.props?.Trend]??Qn[o?.props?.Theme]??`positive`)},n=o?.text??o?.props?.Text??a?.textList?.[0]??a?.text;n&&(e.label=D(n)),typeof s==`string`&&s&&(e.subLabel=D(s)),t.trend={kind:`object`,fields:e}}let c=e.props?.[`Dock-Icon`]===!0?(e.nested??[]).find(e=>e.path===`Metric-Icon`):null,l=c?[...n.mapping.sets.values()].find(e=>e.code===`DockIcon`):null;if(e.props?.[`Dock-Icon`]===!1&&(t.icon=D(!1)),c&&l){let e=A({...c,set:c.set??{id:l.id,name:l.name}},l,n.mapping,n.notes,`Metric › Metric-Icon`);e.icon&&e.icon.value!==`icon-home-02-solid`&&(t.icon=e.icon),e.theme&&e.theme.value!==`neutral`&&(t.iconTheme=e.theme),e.background&&e.background.value!==`subtle`&&(t.iconBackground=e.background)}delete t.children}var er=`Chat/Section/Conversation`,tr=`Chat/Section/Read-List`,nr={like:`👍`,heart:`❤️`,lol:`😆`,surprised:`😮`,sad:`😢`,angry:`😡`},rr={Like:`like`,Heart:`heart`,LOL:`lol`,Surprised:`surprised`,Sad:`sad`,Angry:`angry`},X=(e,t)=>Array.isArray(e.texts)?e.texts.find(e=>e.name===t)?.characters:e.texts?.[t],ir=e=>e.set?.name===`Avatar/Single`||/^Avatar(\[\d+\])?$/.test(e.path),ar=e=>e?.name??(e&&!or(e.path)?e.path:void 0),or=e=>/^Avatar(\[\d+\])?$/.test(e??``),sr=(e,t)=>{let n={name:D(t??ar(e)??e?.text??`?`)},r=String(e?.props?.Theme??``).toLowerCase();return r&&r!==`photo`&&r!==`neutral`&&(n.theme=D(r)),{kind:`object`,fields:n}};function cr(e,t,n){let r=`ChatMessage "${e.name}"`,i=(e.nested??[]).find(ir),a=X(e,`Name`)??ar(i);if(e.props?.Side!==`You`&&e.props?.Avatar!==!1&&(i||a)&&(t.author=sr(i,a),a||n.notes.push(`${r}: its author is named by the Avatar's initials (${i?.text??`?`}); give the name in the Studio`)),e.props?.Reaction!==`Yes`)return;let o=[...e.innerSlots??[],...e.slots??[]].find(e=>e.name===`Emoji-Items`),s=e=>String(e??``).replace(/\uFE0F/g,``),c=(o?.children??[]).filter(e=>e.type===`INSTANCE`).map(e=>{let t=rr[e.props?.Emoji],n=X(e,`Message`)??e.text;return t&&(!n||s(n)===s(nr[t]))?t:n??t}).filter(Boolean);if(!c.length)return;let l=(e.nested??[]).find(e=>e.path===`Bubble/Chat`),u=l?.props?.Counter===`Yes`?Number.parseInt(l.texts?.Count??l.text??``,10):0;t.reactions={kind:`array`,items:c.map((e,t)=>({kind:`object`,fields:{kind:D(e),...t===0&&u>c.length?{count:D(u-c.length+1)}:{}}}))}}function lr(e,t,n){if(e?.name!==`ChatMessage`)return e;let r=(t.nested??[]).filter(ir),i=t.props?.[`Seen by`]===`5+`&&Number.parseInt(String((t.nested??[]).find(e=>e.path===`Badge`)?.text??``).replace(/\D/g,``),10)||0,a=t.props?.[`Seen by`]===`5+`?5:Number(t.props?.[`Seen by`])||r.length,o=Array.from({length:a+i},(e,t)=>sr(r[t],ar(r[t])??r[t]?.text??`Reader ${t+1}`));return(r.length<a+i||r.some(e=>!ar(e)))&&n.notes.push(`ChatMessage "${t.name}": readers Figma does not name are named by their initials (or "Reader N"); give their names in the Studio`),{...e,props:{...e.props,seenBy:{kind:`array`,items:o}}}}function ur(e,t){let n=e=>e.type===`FRAME`&&e.name===`ChatDateDivider`&&(e.children??[]).length===1&&e.children[0].type===`TEXT`?{kind:`element`,name:`ChatDateDivider`,props:{},children:[{kind:`text`,value:e.children[0].characters??``}]}:null;return{kind:`element`,name:`ChatThread`,props:{},children:(e.children??[]).flatMap(e=>e.type===`INSTANCE`&&e.set?.name===er?(e.slots??[]).flatMap(e=>e.children??[]).map(e=>G(e,t)):[n(e)??G(e,t)]).filter(Boolean)}}var dr=`Color-Selector`,fr=new Map(Object.entries(f).filter(([,e])=>typeof e==`string`&&e.startsWith(`var(`)));function pr(e,t,n){let r=[],i=null;for(let t of e){let e=t.fill?fr.get(t.fill.startsWith(`Color/`)?t.fill:`Color/${t.fill}`):void 0;if(!e){n.notes.push(`ColorSelector: the swatch "${t.name}" is painted with no Zen colour variable: left out`);continue}r.push({kind:`object`,fields:{value:D(e),label:D(t.name&&!t.name.includes(`/`)&&t.name!==dr?t.name:t.fill.split(`/`).slice(-2).join(` `))}}),t.props?.Select===`Yes`&&(i=e)}let a={colors:{kind:`array`,items:r}};return i&&(a.value=D(i)),t&&!/^(Frame|Stack|ColorSelector)( \d+)?$/.test(t)&&(a[`aria-label`]=D(t)),{kind:`element`,name:`ColorSelector`,props:a,children:[]}}function mr(e){let t=t=>(e.nested??[]).find(e=>e.path===t),n=t=>((e.slots??[]).find(e=>e.name===`Trailing-Slot`&&e.within===t)?.children??[]).map(e=>{let t=(e.nested??[]).find(e=>e.path===`Button`);return{name:e.name,...t?.swapIcon?{icon:t.swapIcon}:{},...e.props?.[`Noti-Dot`]===!0?{dot:!0}:{}}}),r=t(`Top-Leading/Action`);return{bar:{props:t(`Top-Heading-Text`)?.props??{},texts:t(`Top-Heading-Text`)?.texts??{}},large:{props:t(`Main-Heading-Text`)?.props??{},texts:t(`Main-Heading-Text`)?.texts??{}},leading:{props:{Type:`Action`,...t(`Top-Leading`)?.props??{}},...r?{action:{name:r.name??`Action`,...r.swapIcon?{icon:r.swapIcon}:{},...r.props?.[`Noti-Dot`]===!0?{dot:!0}:{}}}:{}},barActions:n(`Navigator-bar`),titleActions:n(`Expand-Heading`),control:(e.slots??[]).find(e=>e.name===`Control-Slot`)?.children??[]}}function hr(e,t){let n=e.props??{},r=e.topNav??mr(e),i=`TopNavigation "${e.name}"`,a={},o=be[n.Type];o&&o!=="default"&&(a.type=D(o)),n.Margin===`Compact`&&(a.margin=D(`compact`));let s=e=>{let n=e.icon&&k(e.icon,t.mapping)?e.icon:null;n||t.notes.push(`${i}: the action "${e.name}" draws ${e.icon??`no icon`}, not a Zen icon: it draws icon-plus-line`);let r=e.name&&e.name!==`Action`&&!e.name.includes(`/`)?e.name:I(n??`icon-plus-line`);return{kind:`object`,fields:{icon:D(n??`icon-plus-line`),label:D(r),...e.dot?{dot:D(!0)}:{}}}},c=e=>({kind:`array`,items:e.map(s)}),l=n[`Top-bar`]!==!1,u=l&&n[`Top-Heading-Text`]!==!1?r.bar??{}:null;u?.texts?.[`Header-Text`]&&(a.title=D(u.texts[`Header-Text`])),u?.props?.Subheading===!0&&u.texts?.Subheading&&(a.subtitle=D(u.texts.Subheading)),u?.props?.Dropdown===!0&&(a.titleDropdown=D(!0),t.notes.push(`${i}: its title shows Figma's Dropdown chevron: give the title a titleMenu or an onTitleClick in the Studio`));let d=n[`Expand-Heading`]===!0?r.large?.texts?.[`Header-Text`]:void 0;if(d){a.largeTitle=D(d);let e={H2:`h2`,H3:`h3`}[r.large?.props?.Type];e&&(a.headingLevel=D(e)),r.large?.props?.Badges===!0&&t.notes.push(`${i}: the large title shows Figma's Badges row: give the TopNavigation largeTitleBadges in the Studio`)}let f=l&&n[`Top-Leading`]!==!1?r.leading:null;f?.props?.Type===`Visual`?t.notes.push(`${i}: its leading visual (Nav-Slot/Visual) is left out: give the TopNavigation a leading in the Studio`):f?.action&&(a.leading=s(f.action));let p=l&&n[`Top-Trailing`]!==!1?r.barActions??[]:[],m=d&&n[`Expand-Trailing`]!==!1?r.titleActions??[]:[];if(l?(p.length&&(a.trailing=c(p)),m.length&&(a.largeTitleAction=m.length===1?s(m[0]):c(m)),d&&!a.leading&&!a.subtitle&&(a.topBar=D(!0))):m.length&&(a.trailing=c(m)),n[`Control-Bar`]===!0){let e=(r.control??[]).flatMap(e=>e.type===`FRAME`&&e.name===`Control`&&e.children?.length===1?e.children:[e]).map(e=>G(e,t)).filter(Boolean),n=e=>{if(e?.kind===`element`){e.name===`Search`&&e.props?.variant?.value!==`popover`&&(e.props.shape?.kind===`literal`&&e.props.shape.value===`rounded`?delete e.props.shape:e.props.shape===void 0&&(e.props.shape=D(`default`)));for(let t of e.children??[])n(t)}};e.forEach(n),e.length&&(a.controlBar={kind:`element`,node:e.length===1?e[0]:{kind:`element`,name:`Stack`,props:{},children:e}})}return{kind:`element`,name:`TopNavigation`,props:a,children:[]}}function gr(e,t){let n=e?.children??[],r=n.findIndex(e=>e.type===`FRAME`&&e.name===`Content`);if(r<0||r>1||n.length>r+2)return null;let i=r===1?n[0]:null,a=n[r+1]??null;if(!i&&!a||i&&i.set?.name!==ue.name||a&&R(a,t)!==`BottomNavigation`)return null;let o={};i&&(o.topNavigation={kind:`element`,node:G(i,t)}),a&&(o.bottomNavigation={kind:`element`,node:G(a,t)});let s=(n[r].children??[]).map(e=>G(e,t)).filter(Boolean);return{props:o,root:s.length===1?s[0]:{kind:`element`,name:`Stack`,props:{gap:D(`none`)},children:s}}}function _r(e,t){let n=gr(e,t);if(n)return n;let[r]=e?.children??[];if(e?.children?.length!==1||r.type!==`FRAME`||r.name!==`Screen`||r.layout?.mode!==`HORIZONTAL`)return null;let i=Mt(r.children?.[0],`Sidebar`,t),a=r.children?.[+!!i];if(!a||a.name!==`Main`||(r.children?.length??0)>(i?2:1))return null;let o=a.children?.find(e=>e.name===`Header`),s=a.children?.find(e=>e.name===`Content`);if(!s)return null;let c={};i&&(c.sidebar={kind:`element`,node:G(i,t)});let l=o?.children?.[0],u=l?It(G(l,t)):null;if(u?.name===`DashboardHeader`&&u.props.type?.value===`main`){let{type:e,subheading:t,...n}=u.props;u={...u,name:`PageHeader`,props:{...n,...t?{description:t}:{}}}}u&&(c.header={kind:`element`,node:u});let d=(s.children??[]).map(e=>G(e,t)).filter(Boolean);return{props:c,root:d.length===1?d[0]:{kind:`element`,name:`Stack`,props:{gap:D(`none`)},children:d}}}var vr=e=>typeof e==`number`&&e<=480?`phone`:typeof e==`number`&&e<=1100?`tablet`:`desktop`;function yr(e,{title:t=e?.name??`From Figma`,mapping:n,file:r=null,locale:i=`en-US`}){let a={mapping:n,notes:[],ids:new Set,drawings:[],keyOwners:new Map,locale:i};e&&=JSON.parse(JSON.stringify(e)),a.vars=Sr(e?.variables,a.notes),Q(e),a.local=Tn(e),a.innerOf=new Map;let o={},s=Hn(e?.modes);s&&(o.modes=s);let c=/^(?:Color\/)?Background\/Canvas\/(Default|Alt|Flat)$/.exec(String(e?.fill??``));c&&(delete e.fill,c[1]!==`Default`&&(o.canvas=D(c[1].toLowerCase()))),typeof e?.minH==`number`&&(e.minH!==(vr(e.width)===`phone`?844:900)&&(o.height=D(e.minH)),delete e.minH);for(let t of e?.reactions??[]){let e=ye(t,a.vars.names);for(let t of e.skipped??[])a.notes.push(`Screen onDelay: ${t} (left out of its actions)`);for(let t of e.notes??[])a.notes.push(`Screen onDelay: ${t}`);e.prop===`onDelay`?o.onDelay={kind:`proto`,action:e.action,args:e.args}:a.notes.push(`the frame's ${e.note??`${e.prop} interaction`}: a Screen takes After delay only`)}let l=_r(e,a),u=l?l.root:G(e,a);Fn(a),u?.name===`Stack`&&u.children.length===1&&u.children[0].name===`AppShell`&&Object.keys(u.props).every(e=>e===`gap`)&&(u=u.children[0]),a.drawings.length&&a.notes.push(`${a.drawings.length} drawings (vectors, shapes: ${[...new Set(a.drawings)].join(`, `)}) are left out: a page has no layer for them`),a.charts&&a.notes.push(`${a.charts} chart${a.charts>1?`s`:``}: the data is the Studio's sample for its kind (Figma's chart is a picture of its own sample data)`);for(let e of a.chartHeads??[])a.notes.push(`${e.name}: its heading (Title "${hn.get(e).title}") shows in Figma; a chart's header is ChartCard's, so put the chart in a Card to keep it (left out)`);let d=t=>e?Z(e,a,t):void 0,f=u?u.name===`Stack`||u.name===`AppShell`?u:{kind:`element`,id:d(`content`),name:`Stack`,props:{},children:[u]}:null,p=f?.name===`AppShell`&&[`topNavigation`,`bottomNavigation`,`actionBar`].some(e=>f.props[e])&&!l?.props?.topNavigation&&!l?.props?.bottomNavigation,m={kind:`element`,id:d(`screen`),name:`Screen`,props:{id:D(`screen-1`),title:D(t),device:D(vr(e?.width)),...o,...l?.props??{},...p?{phoneLinked:{kind:`array`,items:[]}}:{}},children:f?[f]:[]},h={kind:`element`,id:d(`board`)??`board`,name:`Board`,props:{},children:[m]},g=new Set,_=t=>{let n=W.get(t);n&&n!==e&&sn(t,n),n&&n!==e&&n.reactions&&!g.has(n)&&(g.add(n),wr(t,n,a))},v=e=>{e.children.forEach((t,n)=>{t.kind===`element`&&(t.id??=`${e.id}.${n}`,_(t),v(t))});for(let[t,n]of Object.entries(e.props))n.kind===`element`&&(n.node.id??=`${e.id}.${t}`,_(n.node),v(n.node))};v(h);let y=typeof e?.page==`string`?{page:e.page,...typeof e.version==`string`?{version:e.version}:{}}:{},b={header:{format:1,title:t,...e?.id?{figma:{file:e.file??r,node:e.id,...y}}:{}},mock:{},...Object.keys(a.vars.vars).length?{vars:a.vars.vars}:{},board:h};return{text:x(b),notes:a.notes,doc:b}}function br(e,t){let n=String(e??``).normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).split(/[^A-Za-z0-9_$]+/).filter(Boolean),r=/^[A-Za-z_$][\w$]*$/.test(String(e))?String(e):n.map((e,t)=>t?e[0].toUpperCase()+e.slice(1):e[0].toLowerCase()+e.slice(1)).join(``)||`variable`;/^\d/.test(r)&&(r=`v${r}`);let i=r;for(let e=2;t.has(i);e+=1)i=`${r}${e}`;return t.add(i),i}var xr={STRING:``,FLOAT:0,BOOLEAN:!1};function Sr(e,t){let n={},r=new Map,i=new Set;for(let a of e?.vars??[]){if(!Object.hasOwn(xr,a?.type)){t.push(`variable ${a?.name}: a ${String(a?.type??``).toLowerCase()} variable; the Studio's hold text, numbers and booleans (left out)`);continue}let e=a.type===`FLOAT`?he(a.value):a.value,o=a.type===`STRING`?typeof e==`string`:a.type===`FLOAT`?typeof e==`number`&&Number.isFinite(e):typeof e==`boolean`,s=o?e:xr[a.type],c=br(a.name,i);c!==a.name&&t.push(`variable "${a.name}" is vars.${c} (a name in code is one word)`),o||t.push(`variable ${a.name}: Figma gives it another variable's value; it starts at ${JSON.stringify(s)}`),a.modes>1&&t.push(`variable ${a.name}: the value of its collection's first mode (the Studio's variables have no modes)`),n[c]=s,r.set(a.name,{name:c,value:s})}return{vars:n,names:r}}function Cr(e,t,n){let r=t?.varBind;if(!r||e?.kind!==`element`)return;let i=e.name,a=(e,t)=>{let r=n.vars.names.get(e);return r||n.notes.push(`${i}: its ${t} is bound to ${e}, which is not one of the page's variables (kept as it shows)`),r?{kind:`ref`,root:`vars`,path:[r.name]}:null},o=(t,r)=>{if(!e.children.some(e=>e.kind===`text`||e.kind===`element`&&e.name===`TextRun`)){n.notes.push(`${i}: its ${r} is bound to vars.${t.path[0]}, but it shows no words (kept as it is)`);return}e.children=[t,...e.children.filter(e=>e.kind!==`text`&&(e.kind!==`element`||e.name!==`TextRun`))]};if(r.text){let e=a(r.text,`words`);e&&o(e,`words`)}if(r.visible){let t=a(r.visible,`Visible`);t&&(e.props.hidden={kind:`expr`,op:`!`,args:[t]})}let s=t.type===`INSTANCE`&&t.set?n.mapping.sets.get(t.set.id)??n.mapping.sets.get(t.set.name):null,c=s?n.mapping.apiProps[s.code]:null;for(let[t,l]of Object.entries(r.props??{})){let r=a(l,t);if(!r)continue;let u=s?.own.find(e=>(e.label??e.prop)===t),d=c?.has(t)||Object.hasOwn(e.props,t)?t:u?.prop??(Ae.test(t)?`children`:null);if(u&&d===u.prop&&u.type===`VARIANT`&&u.options?.[n.vars.names.get(l).value]!==n.vars.names.get(l).value){n.notes.push(`${i}: its ${t} is bound to vars.${r.path[0]}, but its options in Figma are not the code's (kept as it shows)`);continue}u?.type===`INSTANCE_SWAP`&&(d=null),d===`children`?o(r,t):d?e.props[d]=r:n.notes.push(`${i}: its ${t} is bound to vars.${r.path[0]}, which the Studio has no prop for (kept as it shows)`)}}function wr(e,t,n){for(let r of t.reactions??[]){let t=ye(r,n.vars.names);for(let r of t.skipped??[])n.notes.push(`${e.name}: ${r} (left out of its actions)`);for(let r of t.notes??[])n.notes.push(`${e.name}: ${r}`);if(t.note){n.notes.push(`${e.name}: ${t.note}`);continue}let i={kind:`proto`,action:t.action,args:t.args};if(r.layer){let a=Object.entries(de[e.name]??{}).find(([,e])=>e===r.layer)?.[0],o=a?e.props[a]:null;o?.kind===`object`?o.fields[t.prop]=i:n.notes.push(`${e.name}: the interaction on its ${String(r.layer).split(`/`).pop()} layer stays as the page has it`);continue}if(t.prop===`onDelay`){n.notes.push(`${e.name}: After delay is a Screen's (on its frame), not a layer's`);continue}e.props[t.prop]=i}}function Z(e,t,n){let r=typeof e?.key==`string`&&e.key?e.key:null;if(r){let i=t.keyOwners.get(r);if(!e.id||i===void 0||i===e.id)return e.id&&t.keyOwners.set(r,e.id),n?`${r}.${n}`:r}return e?.id?Tr(e.id,n):void 0}function Q(e){if(!e||typeof e!=`object`)return;let t=typeof e.key==`string`&&e.key?e.key:null;for(let n of e.slots??[])t&&(n.key??=`${t}.${n.name}`),(n.children??[]).forEach(Q);for(let t of e.innerSlots??[])(t.children??[]).forEach(Q);t&&e.rows&&(e.rowKeys=Object.fromEntries(Object.keys(e.rows).map(e=>[e,`${t}.${e}`]))),(e.children??[]).forEach(Q)}function Tr(e,t){return`f${String(e).replace(/:/g,`-`).replace(/;/g,`_`)}${t?`.${t}`:``}`}var $=e=>a(()=>import(`node:${e}`),[]);async function Er(e){let{default:t}=await $(`fs`),{default:n}=await $(`path`),{fileURLToPath:r,pathToFileURL:i}=await $(`url`),o=e??n.resolve(n.dirname(r(import.meta.url)),`../..`),{FIGMA_PROPS:s}=await a(async()=>{let{FIGMA_PROPS:e}=await import(i(n.join(o,`src/platform/studio/inspector/figmaProps.generated.ts`)).href);return{FIGMA_PROPS:e}},[]),c=JSON.parse(t.readFileSync(n.join(o,`docs/figma-contracts/component-properties.json`),`utf8`)),l=fe(t.readdirSync(n.join(o,`docs/api`)).filter(e=>e.endsWith(`.json`)).flatMap(e=>JSON.parse(t.readFileSync(n.join(o,`docs/api`,e),`utf8`)).components??[])),{typographyStyles:u}=await a(()=>import(i(n.join(o,`src/tokens/typography.generated.ts`)).href),[]).catch(()=>({typographyStyles:null})),d=t.readFileSync(n.join(o,`src/icons/generated/names.ts`),`utf8`),f=[...new Set([...d.matchAll(/"((?:icon|ic)-[a-z0-9-]+)"/g)].map(e=>e[1]))],{DATA_SLOTS:p}=await a(async()=>{let{DATA_SLOTS:e}=await import(i(n.join(o,`src/platform/studio/slots/dataSlots.ts`)).href);return{DATA_SLOTS:e}},[]);return ce({figmaProps:s,contract:c,apiProps:l,textStyles:u?Object.keys(u):null,iconNames:f,dataSlots:p})}if(typeof process<`u`&&process.argv?.[1]&&import.meta.url===(await $(`url`)).pathToFileURL((await $(`path`)).resolve(process.argv[1])).href){let{default:e}=await $(`fs`),[t,n]=process.argv.slice(2),r=e=>process.argv.find(t=>t.startsWith(`--${e}=`))?.slice(e.length+3);if(t===`code`&&n)console.log(De(n,{part:Number(r(`part`)??0)}));else if(t===`page`&&n){let{doc:t,notes:n}=yr(ke(process.argv.slice(3).filter(e=>!e.startsWith(`--`)).map(t=>e.readFileSync(t,`utf8`).replace(/\r?\n$/,``))),{title:r(`title`),mapping:await Er(),file:r(`file`)??null,locale:r(`locale`)??`en-US`}),i=x(t,{ids:!process.argv.includes(`--no-ids`)});r(`out`)?e.writeFileSync(r(`out`),i):process.stdout.write(i);for(let e of n)console.error(`note: ${e}`)}else console.error(`usage: figma-pull.mjs code <nodeId> | page <part files…> [--title=…] [--file=<figma file key>] [--locale=vi-VN] [--out=<file.zen.tsx>] [--no-ids]`),process.exit(1)}export{yr as pageFromFigma};