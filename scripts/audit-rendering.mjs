import { createServer } from 'node:http'
import { createReadStream, existsSync, statSync } from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const playgroundDist = path.join(root, 'playground/dist')

/**
 * Browser rendering audit for the component set.
 *
 * The unit tests run in jsdom, which has no layout: it cannot know that an
 * element's shadow is being clipped by an ancestor, that a control's hit area
 * is too small, or that a hover state never paints. Those defects compile,
 * pass every existing gate, and are still wrong on screen — T29 exists because
 * one of them shipped.
 *
 * This is deliberately not part of `npm run verify`: it needs a real browser
 * and the built playground. Run it after changing component geometry, state
 * layers, or elevation:
 *
 *   npm run build && npm run playground:build && npm run audit:rendering
 *
 * Findings are reported, not thrown, except where they are unambiguous. Judge
 * each one — a clip can be a component's documented shape contract rather than
 * a defect. Cleared findings belong in the allowlists below with their reason.
 */

/**
 * Clipping that is a component's contract rather than a defect.
 *
 * `Surface` clips content to its shape, which is what Material's own
 * `Modifier.clip(shape)` does, and the progress components draw an oversized
 * path inside a clip to express their value. A child shadow cut by either is
 * expected.
 */
const legitimateClips = [
  { selector: 'm3e-surface', reason: 'Surface clips content to its shape by contract' },
  { selector: 'wave-clip', reason: 'WavyProgress clips an oversized wave path to the value' },
  { selector: 'progress', reason: 'Progress indicators clip their track/indicator geometry' },
  { selector: 'example__frame', reason: 'Playground example frame, not library CSS' },
]

/**
 * Controls whose measured hit area is smaller than 44px on an axis, with the
 * conformance reason. `SegmentedButtonGroup` matches the pinned Compose source,
 * which applies no `minimumInteractiveComponentSize` there.
 */
const smallTargetExemptions = [
  {
    selector: 'm3e-segmented-button__input',
    reason:
      'Pinned Compose source applies no minimumInteractiveComponentSize to segmented buttons; ' +
      '40px container height still clears WCAG 2.2 SC 2.5.8 (24px). Recorded in the component conformance file.',
  },
  {
    selector: 'm3e-time-picker__period-option',
    reason:
      'Pinned TimePicker/TimeInput tokens split 52x80 and 216x38 period containers into two items, ' +
      'and the source measure policies constrain each item to half that fixed container. The resulting ' +
      '40px vertical or 107x36px horizontal target clears WCAG 2.2 SC 2.5.8 (24px).',
  },
]

/**
 * Invisible form/validity proxies that deliberately do not overlay the painted
 * component. Their visible sibling is the interaction target; the input exists
 * only so native constraint validation, submission, and external `form`
 * association remain available.
 */
const overlayContainmentExemptions = [
  {
    selector: 'm3e-date-picker__form-control',
    reason:
      'DatePicker uses a clipped, opacity-zero type=date input only as a native form and validity proxy; ' +
      'the visible TextField trigger owns the complete click surface.',
  },
]

/*
 * Hover, focus, and pressed rendering is deliberately NOT audited here.
 *
 * It was tried and removed. Measuring it reliably needs per-component knowledge
 * of where the state layer lives — it sits on a sibling for the native inputs
 * and on a descendant container for the buttons — and `:focus-visible` only
 * matches once keyboard modality is established, so a naive pass reports every
 * component as broken. Every state was verified by hand during T29 and paints
 * correctly. A gate that cries wolf is worse than no gate, so this file only
 * asserts what it can assert without false positives.
 */

function serve(directory, port) {
  const types = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.svg': 'image/svg+xml',
    '.woff2': 'font/woff2',
  }
  const server = createServer((request, response) => {
    const url = decodeURIComponent(request.url.split('?')[0])
    let file = path.join(directory, url)
    if (!existsSync(file) || statSync(file).isDirectory()) file = path.join(directory, 'index.html')
    response.setHeader('content-type', types[path.extname(file)] ?? 'application/octet-stream')
    createReadStream(file).pipe(response)
  })
  return new Promise((resolve) => server.listen(port, () => resolve(server)))
}

if (!existsSync(path.join(playgroundDist, 'index.html'))) {
  process.stderr.write(
    'playground/dist is missing. Run npm run build && npm run playground:build first.\n',
  )
  process.exit(1)
}

let chromium
try {
  ;({ chromium } = await import('playwright-core'))
} catch {
  process.stderr.write('playwright-core is not installed; skipping the rendering audit.\n')
  process.exit(0)
}

const executablePath = process.env.M3E_CHROMIUM_PATH
if (!executablePath) {
  process.stderr.write(
    'Set M3E_CHROMIUM_PATH to a Chromium/Chrome executable to run the rendering audit.\n',
  )
  process.exit(0)
}

const server = await serve(playgroundDist, 4599)
const browser = await chromium.launch({ executablePath })
const context = await browser.newContext({ viewport: { width: 1400, height: 1200 }, hasTouch: false })
const page = await context.newPage()
await page.goto('http://localhost:4599/', { waitUntil: 'networkidle' })
await page.waitForTimeout(900)

// The library gates hover styles behind `@media (hover: hover)`, correctly. An
// audit run without a fine pointer reports every hover state as missing, which
// is a harness failure rather than a finding.
const pointer = await page.evaluate(() => ({
  hover: matchMedia('(hover: hover)').matches,
  fine: matchMedia('(pointer: fine)').matches,
}))
if (!pointer.hover || !pointer.fine) {
  process.stderr.write(
    'This browser reports no hover-capable fine pointer; hover findings would all be false. Aborting.\n',
  )
  await browser.close()
  server.close()
  process.exit(1)
}

// Every probe below reports "no defects found" when it finds nothing to
// measure, so a playground that failed to render would pass this audit
// silently. That is not hypothetical: a single bad prop in one example throws
// during render, React unmounts the whole tree, and the page is left blank. A
// census of the families with source-geometry probes turns that into a failure.
const census = await page.evaluate(() =>
  Object.fromEntries(
    [
      '.m3e-chip',
      '.m3e-list-item',
      '.m3e-slider',
      '.m3e-divider',
      '.m3e-badge',
      '.m3e-bottom-sheet',
      '.m3e-app-bar',
      '.m3e-search-bar',
      '.m3e-search-app-bar',
      '.m3e-carousel',
    ].map((selector) => [selector, document.querySelectorAll(selector).length]),
  ),
)
const missing = Object.entries(census).filter(([, count]) => count === 0)
if (missing.length > 0) {
  process.stderr.write(
    `The playground rendered no ${missing.map(([selector]) => selector).join(', ')}; ` +
      'the probes below would pass vacuously. Check the playground for a render error.\n',
  )
  await browser.close()
  server.close()
  process.exit(1)
}

// Expand anything that hides content behind an interaction.
const trigger = await page.$('.m3e-fab-menu__trigger')
if (trigger) {
  await trigger.click()
  await page.waitForTimeout(1000)
}

const findings = []

const splitButtonGeometry = await page.evaluate(() => {
  const sizes = {
    'extra-small': [32, 48, 4],
    small: [40, 48, 8],
    medium: [56, 56, 8],
    large: [96, 96, 12],
    'extra-large': [136, 136, 16],
  }
  const results = []
  const examples = document.querySelector('[aria-label="Split button sizes"]')
  for (const [size, [height, width, gap]] of Object.entries(sizes)) {
    const root = examples?.querySelector(`.m3e-split-button[data-m3e-size="${size}"]`)
    const leading = root?.querySelector('.m3e-split-button__leading-container')
    const trailing = root?.querySelector('.m3e-split-button__trailing-container')
    const icon = leading?.querySelector('.m3e-split-button__icon')
    const label = leading?.querySelector('.m3e-split-button__label')
    if (!leading || !trailing || !icon || !label) {
      results.push(`missing ${size} size example or visual slots`)
      continue
    }
    for (const part of [leading, trailing]) {
      const visual = part.getBoundingClientRect()
      const target = part.parentElement.getBoundingClientRect()
      if (Math.abs(visual.height - height) > 0.5 || target.height < Math.max(48, height) - 0.5
        || target.width < Math.max(48, visual.width) - 0.5) {
        results.push(`${size} ${part.className} paints ${visual.height}px in a ${target.width}×${target.height}px target`)
      }
    }
    const trailingWidth = trailing.getBoundingClientRect().width
    if (Math.abs(trailingWidth - width) > 0.5) {
      results.push(`${size} trailing width is ${trailingWidth}px, expected ${width}px`)
    }
    const iconGap = label.getBoundingClientRect().left - icon.getBoundingClientRect().right
    if (Math.abs(iconGap - gap) > 0.5) {
      results.push(`${size} icon gap is ${iconGap}px, expected ${gap}px`)
    }
  }
  return results
})
for (const finding of splitButtonGeometry) findings.push(`Split Button geometry: ${finding}`)

// --- Elevation shadows clipped by an ancestor -------------------------------
const clipped = await page.evaluate(() => {
  const extentOf = (shadow) => {
    let extent = 0
    for (const layer of shadow.split(/,(?![^()]*\))/)) {
      const numbers = [...layer.matchAll(/(-?[\d.]+)px/g)].map((match) => parseFloat(match[1]))
      if (numbers.length >= 3) {
        extent = Math.max(extent, Math.abs(numbers[0]) + Math.abs(numbers[1]) + numbers[2] + (numbers[3] ?? 0))
      }
    }
    return extent
  }
  const results = []
  for (const element of document.querySelectorAll('*')) {
    const styles = getComputedStyle(element)
    if (!styles.boxShadow || styles.boxShadow === 'none' || styles.boxShadow.includes('inset')) continue
    const extent = extentOf(styles.boxShadow)
    if (extent < 2) continue
    const box = element.getBoundingClientRect()
    if (box.width < 6 || box.height < 6) continue
    let ancestor = element.parentElement
    while (ancestor && ancestor !== document.body) {
      const ancestorStyles = getComputedStyle(ancestor)
      if (/hidden|clip/.test(ancestorStyles.overflowX) || /hidden|clip/.test(ancestorStyles.overflowY)) {
        const ancestorBox = ancestor.getBoundingClientRect()
        const cut =
          box.left - extent < ancestorBox.left - 0.5 ||
          box.right + extent > ancestorBox.right + 0.5 ||
          box.top - extent < ancestorBox.top - 0.5 ||
          box.bottom + extent > ancestorBox.bottom + 0.5
        if (cut) {
          results.push({
            element: `${element.tagName}.${String(element.className).slice(0, 40)}`,
            clipper: String(ancestor.className).slice(0, 60),
            extent: Math.round(extent),
          })
        }
        break
      }
      ancestor = ancestor.parentElement
    }
    }
  return results
})

for (const hit of clipped) {
  const allowed = legitimateClips.find((entry) => hit.clipper.includes(entry.selector))
  if (allowed) continue
  findings.push(
    `Elevation shadow clipped: ${hit.element} (~${hit.extent}px) cut by .${hit.clipper}. ` +
      'A wrapper that clips a shadowed child without a shape of its own leaves only the shadow corners.',
  )
}

// --- Interactive target size ------------------------------------------------
const small = await page.evaluate(() => {
  const results = []
  const selector =
    'button,[role=tab],[role=menuitem],[role=menuitemcheckbox],input[type=checkbox],input[type=radio],input[type=range],a[href],[role=switch]'
  for (const element of document.querySelectorAll(selector)) {
    const box = element.getBoundingClientRect()
    if (box.width === 0 || box.height === 0) continue
    if (element.closest('[aria-hidden="true"]')) continue
    if (box.height < 44 || box.width < 44) {
      results.push({
        element: `${element.tagName}.${String(element.className).slice(0, 40)}`,
        size: `${Math.round(box.width)}x${Math.round(box.height)}`,
      })
    }
  }
  return results
})

for (const hit of small) {
  const exempt = smallTargetExemptions.find((entry) => hit.element.includes(entry.selector))
  if (exempt) continue
  findings.push(`Interactive target under 44px: ${hit.element} is ${hit.size}`)
}

// --- Overlay-input hit containment ------------------------------------------
// The check above asks whether a target is big enough. It cannot see a target
// that is big enough and still in the wrong place, which is how T59 shipped: a
// 48x48 Switch input under a 52x32 track left 2px of painted track dead at each
// end, and the measured box cleared 44px on both axes the whole time.
//
// Only the overlay pattern can produce this. A control that paints itself
// (`button.m3e-button`) contains its own visual, and a child that escapes its
// box is still in its subtree, so a click there bubbles to the control. An
// invisible `<input>` layered over a painted *sibling* has no such path: the
// sibling is `aria-hidden` and carries no handler. Every painted pixel outside
// the input's box is dead unless a `<label>` forwards it.
//
// Upstream the invariant holds by construction — `minimumInteractiveComponentSize()`
// is `maxOf(placeable, 48dp)` per axis, which can only grow the target. CSS
// `inline-size: 48px` is a clamp instead, so a wider visual overhangs it.
const uncovered = await page.evaluate(() => {
  const paints = (element) => {
    const s = getComputedStyle(element)
    if (s.visibility === 'hidden' || s.display === 'none' || parseFloat(s.opacity) === 0) return false
    if (s.backgroundColor && s.backgroundColor !== 'transparent' && !/,\s*0\)$/.test(s.backgroundColor)) return true
    if (
      parseFloat(s.borderTopWidth) > 0 &&
      s.borderTopStyle !== 'none' &&
      !/,\s*0\)$/.test(s.borderTopColor)
    ) {
      return true
    }
    if (s.boxShadow && s.boxShadow !== 'none') return true
    if (s.backgroundImage && s.backgroundImage !== 'none') return true
    return false
  }

  const results = []
  const census = { overlays: 0, measured: 0 }

  for (const control of document.querySelectorAll('input')) {
    const styles = getComputedStyle(control)
    if (parseFloat(styles.opacity) !== 0 || styles.position !== 'absolute') continue
    let root = control.parentElement
    while (root && !/(^|\s)m3e-[a-z-]+(\s|$)/.test(root.className || '')) root = root.parentElement
    if (!root) continue
    census.overlays += 1

    const target = control.getBoundingClientRect()
    if (target.width === 0 || target.height === 0) continue

    let left = Infinity
    let top = Infinity
    let right = -Infinity
    let bottom = -Infinity
    for (const node of [root, ...root.querySelectorAll('*')]) {
      if (node === control || control.contains(node)) continue
      if (!paints(node)) continue
      const box = node.getBoundingClientRect()
      if (box.width === 0 || box.height === 0) continue
      left = Math.min(left, box.left)
      top = Math.min(top, box.top)
      right = Math.max(right, box.right)
      bottom = Math.max(bottom, box.bottom)
    }
    if (left === Infinity) continue
    census.measured += 1

    const overhang = Math.max(
      target.left - left,
      target.top - top,
      right - target.right,
      bottom - target.bottom,
    )
    if (overhang < 0.5) continue

    // A `<label>` wrapping the input forwards a click from anywhere in its own
    // box, so an overhang inside one is reachable rather than dead. The
    // segmented button relies on this: its 1px border ring sits outside the
    // input's padding-box origin and is still fully clickable.
    let forwarded = false
    for (let node = control.parentElement; node; node = node.parentElement) {
      if (node.tagName !== 'LABEL') continue
      const box = node.getBoundingClientRect()
      if (
        box.left <= left + 0.5 &&
        box.top <= top + 0.5 &&
        box.right >= right - 0.5 &&
        box.bottom >= bottom - 0.5
      ) {
        forwarded = true
        break
      }
    }
    if (forwarded) continue

    results.push({
      element: `${(root.className || '').split(' ')[0]} > input.${String(control.className).split(' ')[0]}`,
      target: `${Math.round(target.width)}x${Math.round(target.height)}`,
      visual: `${Math.round(right - left)}x${Math.round(bottom - top)}`,
      overhang: Math.round(overhang * 10) / 10,
    })
  }
  return { results, census }
})

// This probe reports nothing when it measures nothing, and the components it
// covers are exactly the ones whose examples could fail to render. A census
// turns a silent no-op into a failure.
if (uncovered.census.measured < 20) {
  process.stderr.write(
    `Only ${uncovered.census.measured} overlay inputs were measurable (${uncovered.census.overlays} found); ` +
      'the hit-containment probe would pass vacuously. Check the playground for a render error.\n',
  )
  await browser.close()
  server.close()
  process.exit(1)
}

// One defective rule produces one finding per instance on the page, which for
// Switch was six identical lines. Report each distinct geometry once.
const uncoveredSeen = new Set()
for (const hit of uncovered.results) {
  const exempt = overlayContainmentExemptions.find((entry) => hit.element.includes(entry.selector))
  if (exempt) continue
  const key = `${hit.element}|${hit.target}|${hit.visual}`
  if (uncoveredSeen.has(key)) continue
  uncoveredSeen.add(key)
  findings.push(
    `Painted pixels outside the hit surface: ${hit.element} is ${hit.target} under a ${hit.visual} visual, ` +
      `overhanging by ${hit.overhang}px with nothing to forward the click. ` +
      'Size the wrapper with max(minimum-interactive-target, <visual size>), as minimumInteractiveComponentSize does.',
  )
}

// --- Chip source geometry ---------------------------------------------------
// T38 translates a 32dp visual container inside a 48dp interaction target,
// fixed 18dp icon / 24dp avatar slots, zero-width absent slots, and a flexible
// label that must not consume its trailing icon.
const chipGeometry = await page.evaluate(() => {
  const results = []
  for (const chip of document.querySelectorAll('.m3e-chip')) {
    // An element inside a `display: none` subtree — the contents of a closed
    // `<dialog>`, for instance — generates no boxes at all, so every measurement
    // below would read zero and report a defect the component does not have. A
    // collapsed-but-rendered element still generates a rect, so it is still
    // audited; only genuinely unrendered subtrees are skipped.
    if (chip.getClientRects().length === 0) continue
    const root = chip.getBoundingClientRect()
    const container = chip.querySelector('.m3e-chip__container')?.getBoundingClientRect()
    if (!container) {
      results.push('missing visual container')
      continue
    }
    if (root.width < 47.5 || root.height < 47.5) {
      results.push(`target ${Math.round(root.width)}x${Math.round(root.height)}`)
    }
    if (container.height < 31.5) {
      results.push(`visual height ${container.height.toFixed(1)}px`)
    }
    if (Math.abs(root.top + root.height / 2 - (container.top + container.height / 2)) > 1) {
      results.push('visual container is not centered in target')
    }

    for (const slot of chip.querySelectorAll('.m3e-chip__slot')) {
      const box = slot.getBoundingClientRect()
      const visible = slot.getAttribute('data-m3e-visible') === 'true'
      const expected = slot.getAttribute('data-m3e-slot') === 'avatar' ? 24 : 18
      if (visible && (Math.abs(box.width - expected) > 0.6 || Math.abs(box.height - expected) > 0.6)) {
        results.push(
          `${slot.getAttribute('data-m3e-slot')} slot ${box.width.toFixed(1)}x${box.height.toFixed(1)}`,
        )
      }
      if (!visible && box.width > 0.6) {
        results.push(`hidden ${slot.getAttribute('data-m3e-position')} slot is ${box.width.toFixed(1)}px`)
      }
    }

    const label = chip.querySelector('.m3e-chip__label')?.getBoundingClientRect()
    const trailing = chip.querySelector(
      '.m3e-chip__slot[data-m3e-position="trailing"][data-m3e-visible="true"]',
    )?.getBoundingClientRect()
    if (label && trailing) {
      const rtl = getComputedStyle(chip).direction === 'rtl'
      const overlaps = rtl ? label.left < trailing.right - 0.5 : label.right > trailing.left + 0.5
      if (overlaps) results.push('label overlaps trailing slot')
    }
  }
  return results
})

for (const finding of chipGeometry) findings.push(`Chip geometry: ${finding}`)

// --- List Item source geometry ---------------------------------------------
// T40 preserves the 56/72/88px minimum line heights, 16px logical edge
// padding, 12px slot spacing, full-row native selection input, and segmented
// 2px gap / logical outer-corner treatment.
const listItemGeometry = await page.evaluate(() => {
  const results = []
  const expectedMinimums = { 1: 56, 2: 72, 3: 88 }
  for (const item of document.querySelectorAll('.m3e-list-item')) {
    // An element inside a `display: none` subtree — the contents of a closed
    // `<dialog>`, for instance — generates no boxes at all, so every measurement
    // below would read zero and report a defect the component does not have. A
    // collapsed-but-rendered element still generates a rect, so it is still
    // audited; only genuinely unrendered subtrees are skipped.
    if (item.getClientRects().length === 0) continue
    const root = item.getBoundingClientRect()
    const styles = getComputedStyle(item)
    const lines = item.getAttribute('data-m3e-lines')
    const expectedMinimum = expectedMinimums[lines]
    if (expectedMinimum && root.height < expectedMinimum - 0.5) {
      results.push(`${lines}-line height ${root.height.toFixed(1)}px`)
    }
    if (
      Math.abs(Number.parseFloat(styles.paddingInlineStart) - 16) > 0.6 ||
      Math.abs(Number.parseFloat(styles.paddingInlineEnd) - 16) > 0.6
    ) {
      results.push(
        `inline padding ${styles.paddingInlineStart}/${styles.paddingInlineEnd}`,
      )
    }

    const leading = item.querySelector('.m3e-list-item__leading')
    const trailing = item.querySelector('.m3e-list-item__trailing')
    if (
      leading &&
      Math.abs(Number.parseFloat(getComputedStyle(leading).marginInlineEnd) - 12) >
        0.6
    ) {
      results.push('leading slot spacing is not 12px')
    }
    if (
      trailing &&
      Math.abs(
        Number.parseFloat(getComputedStyle(trailing).marginInlineStart) - 12,
      ) > 0.6
    ) {
      results.push('trailing slot spacing is not 12px')
    }

    const input = item.querySelector('.m3e-list-item__input')
    if (input) {
      const inputBox = input.getBoundingClientRect()
      if (
        Math.abs(inputBox.left - root.left) > 0.6 ||
        Math.abs(inputBox.right - root.right) > 0.6 ||
        Math.abs(inputBox.top - root.top) > 0.6 ||
        Math.abs(inputBox.bottom - root.bottom) > 0.6
      ) {
        results.push('native selection input does not cover the row')
      }
    }

    if (item.getAttribute('data-m3e-segmented') !== 'true') continue
    const position = item.getAttribute('data-m3e-position')
    const radii = {
      topStart: Number.parseFloat(styles.borderStartStartRadius),
      topEnd: Number.parseFloat(styles.borderStartEndRadius),
      bottomStart: Number.parseFloat(styles.borderEndStartRadius),
      bottomEnd: Number.parseFloat(styles.borderEndEndRadius),
    }
    if (
      (position === 'middle' || position === 'last') &&
      Math.abs(Number.parseFloat(styles.marginBlockStart) - 2) > 0.6
    ) {
      results.push(`${position} segmented gap is not 2px`)
    }
    if (
      position === 'first' &&
      !(
        radii.topStart > radii.bottomStart &&
        radii.topEnd > radii.bottomEnd
      )
    ) {
      results.push('first segmented item lacks outer top corners')
    }
    if (
      position === 'last' &&
      !(
        radii.bottomStart > radii.topStart &&
        radii.bottomEnd > radii.topEnd
      )
    ) {
      results.push('last segmented item lacks outer bottom corners')
    }
    if (
      position === 'middle' &&
      input?.matches(':checked') &&
      new Set(Object.values(radii).map((value) => value.toFixed(1))).size !== 1
    ) {
      results.push('selected middle segmented item does not use one state shape')
    }
  }
  return results
})

for (const finding of listItemGeometry) findings.push(`List Item geometry: ${finding}`)

// --- Divider source geometry ------------------------------------------------
// T42 keeps the sourced 1px thickness on the correct axis for each
// orientation, fills the inline axis when horizontal, and fills the cross axis
// of a bounded flex parent when vertical. The vertical case is the reason this
// probe exists: `align-self: stretch` is the translation of the source's
// `fillMaxHeight()`, and jsdom cannot see whether it actually stretched.
const dividerGeometry = await page.evaluate(() => {
  const results = []
  for (const divider of document.querySelectorAll('.m3e-divider')) {
    // An element inside a `display: none` subtree — the contents of a closed
    // `<dialog>`, for instance — generates no boxes at all, so every measurement
    // below would read zero and report a defect the component does not have. A
    // collapsed-but-rendered element still generates a rect, so it is still
    // audited; only genuinely unrendered subtrees are skipped.
    if (divider.getClientRects().length === 0) continue
    const box = divider.getBoundingClientRect()
    const styles = getComputedStyle(divider)
    const vertical = divider.getAttribute('data-m3e-orientation') === 'vertical'
    const thickness = vertical ? box.width : box.height
    const length = vertical ? box.height : box.width

    if (Math.abs(thickness - 1) > 0.6) {
      results.push(
        `${vertical ? 'vertical' : 'horizontal'} thickness ${thickness.toFixed(2)}px`,
      )
    }
    if (length < 1) {
      results.push(
        `${vertical ? 'vertical' : 'horizontal'} divider collapsed to ${length.toFixed(1)}px`,
      )
    }

    // A visible line must actually paint. Forced-colors is not active here, so
    // the background color is the author's and must not be transparent.
    if (/^(?:transparent|rgba\(0, 0, 0, 0\))$/.test(styles.backgroundColor)) {
      results.push('divider paints no background color')
    }

    // The user-agent border and block margins of `hr` must be neutralised, or
    // the rule renders at the wrong thickness with unrequested spacing.
    if (Number.parseFloat(styles.borderTopWidth) > 0.01) {
      results.push(`divider retains a user-agent border ${styles.borderTopWidth}`)
    }
    if (
      Number.parseFloat(styles.marginBlockStart) > 0.01 ||
      Number.parseFloat(styles.marginBlockEnd) > 0.01
    ) {
      results.push('divider retains user-agent block margins')
    }

    const parent = divider.parentElement
    if (!parent) continue
    const parentBox = parent.getBoundingClientRect()
    const parentStyles = getComputedStyle(parent)

    if (vertical && parentStyles.display === 'flex' && parentStyles.flexDirection === 'row') {
      const parentContent =
        parentBox.height -
        Number.parseFloat(parentStyles.paddingTop) -
        Number.parseFloat(parentStyles.paddingBottom)
      if (parentContent - box.height > 0.6) {
        results.push(
          `vertical divider ${box.height.toFixed(1)}px does not fill its ${parentContent.toFixed(1)}px flex row`,
        )
      }
    }

    // Compare edges, not widths: an inset divider keeps the parent's width
    // while escaping its end edge, which a width comparison cannot see.
    if (
      !vertical &&
      (box.right - parentBox.right > 0.6 || parentBox.left - box.left > 0.6)
    ) {
      results.push('horizontal divider escapes its container edges')
    }
  }
  return results
})

for (const finding of dividerGeometry) findings.push(`Divider geometry: ${finding}`)

// --- Bottom Sheet source geometry -------------------------------------------
// T45 keeps the sourced 32x4 drag-handle bar inside a 48px interactive box
// (22px of `DragHandleVerticalPadding` above and below), rounds only the top
// corners with `CornerExtraLargeTop`, caps the container at the sourced 640px,
// and rests a standard sheet on its peek height. jsdom sees none of it: the
// handle target, the corner asymmetry, and whether the peek band actually
// clipped are all layout facts.
const bottomSheetGeometry = await page.evaluate(() => {
  const results = []
  for (const sheet of document.querySelectorAll('.m3e-bottom-sheet')) {
    const container = sheet.querySelector('.m3e-bottom-sheet__container')
    // Skip a closed modal sheet: a `display: none` subtree generates no boxes,
    // so every measurement below would read zero.
    if (!container || container.getClientRects().length === 0) continue

    const variant = sheet.getAttribute('data-m3e-variant')
    const state = sheet.getAttribute('data-m3e-state')
    const box = container.getBoundingClientRect()
    const styles = getComputedStyle(container)

    if (box.width > 640.6) {
      results.push(`${variant} container ${box.width.toFixed(1)}px exceeds the sourced 640px cap`)
    }

    // `CornerExtraLargeTop` is 28px on the top corners and square below.
    const top = Number.parseFloat(styles.borderStartStartRadius)
    const bottom = Number.parseFloat(styles.borderEndStartRadius)
    if (state !== 'hidden' && Math.abs(top - 28) > 0.6) {
      results.push(`${variant} top corner ${top.toFixed(1)}px is not the sourced 28px`)
    }
    if (bottom > 0.6) {
      results.push(`${variant} bottom corner ${bottom.toFixed(1)}px should be square`)
    }

    if (/^(?:transparent|rgba\(0, 0, 0, 0\))$/.test(styles.backgroundColor)) {
      results.push(`${variant} container paints no background color`)
    }

    const handle = container.querySelector('.m3e-bottom-sheet__drag-handle')
    if (handle && handle.getClientRects().length > 0) {
      const handleBox = handle.getBoundingClientRect()
      // 22 + 4 + 22. This is both the sourced spacing and the target size the
      // Material accessibility guidance requires of a resize affordance.
      if (Math.abs(handleBox.height - 48) > 0.6) {
        results.push(`drag handle target ${handleBox.height.toFixed(1)}px is not 48px`)
      }
      const bar = handle.querySelector('.m3e-bottom-sheet__drag-handle-bar')
      if (bar) {
        const barBox = bar.getBoundingClientRect()
        if (Math.abs(barBox.width - 32) > 0.6 || Math.abs(barBox.height - 4) > 0.6) {
          results.push(
            `drag handle bar ${barBox.width.toFixed(1)}x${barBox.height.toFixed(1)} is not the sourced 32x4`,
          )
        }
        // The bar must be centred on the sheet, as the source's `Box` with
        // `Alignment.Center` places it.
        const barCentre = barBox.left + barBox.width / 2
        const sheetCentre = box.left + box.width / 2
        if (Math.abs(barCentre - sheetCentre) > 1) {
          results.push('drag handle bar is not centred on the sheet')
        }
      }
    }

    // A standard sheet resting at its peek height must actually clip to that
    // band; if it renders at full content height the peek anchor did nothing.
    if (variant === 'standard' && state === 'partiallyExpanded') {
      const content = container.querySelector('.m3e-bottom-sheet__content')
      if (content && content.scrollHeight - box.height < 1) {
        results.push(
          `standard sheet at peek height ${box.height.toFixed(1)}px did not clip its content`,
        )
      }
      const parent = sheet.parentElement
      if (parent) {
        const parentBox = parent.getBoundingClientRect()
        if (box.bottom - parentBox.bottom > 0.6) {
          results.push('standard sheet escapes the bottom edge of its container')
        }
      }
    }
  }
  return results
})

for (const finding of bottomSheetGeometry) findings.push(`Bottom Sheet geometry: ${finding}`)

// --- App Bar scroll coupling and source geometry -----------------------------
// T46's substance is scroll-driven and entirely invisible to jsdom: sticky
// pinning, the on-scroll container-color swap, the collapse fraction, and the
// sourced 64/152 heights are all layout facts. This probe actually scrolls
// the playground's inner panels and asserts the outcomes.
const appBarScroll = await page.evaluate(async () => {
  const results = []
  const settle = (extraMs = 60) =>
    new Promise((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(resolve, extraMs))),
    )

  const bars = [...document.querySelectorAll('.m3e-app-bar')]
  for (const bar of bars) {
    if (bar.getClientRects().length === 0) continue
    const row = bar.querySelector('.m3e-app-bar__row')
    const rowBox = row?.getBoundingClientRect()
    if (!rowBox || Math.abs(rowBox.height - 64) > 0.6) {
      results.push(`bar row height ${rowBox?.height.toFixed(1)}px is not the sourced 64px`)
    }
  }

  const pinned = document.querySelector('.m3e-app-bar[data-m3e-scroll-behavior="pinned"]')
  const pinnedPanel = pinned?.parentElement
  if (pinned && pinnedPanel) {
    const restColor = getComputedStyle(pinned).backgroundColor
    pinnedPanel.scrollTop = 120
    await settle()
    if (!pinned.hasAttribute('data-m3e-scrolled')) {
      results.push('pinned bar is not marked scrolled after its panel scrolls')
    }
    const barBox = pinned.getBoundingClientRect()
    const panelBox = pinnedPanel.getBoundingClientRect()
    if (Math.abs(barBox.top - panelBox.top) > 1) {
      results.push(
        `pinned bar sits ${(barBox.top - panelBox.top).toFixed(1)}px from its scrollport top instead of sticking`,
      )
    }
    const scrolledColor = getComputedStyle(pinned).backgroundColor
    if (scrolledColor === restColor) {
      results.push('pinned bar container color did not swap to the on-scroll role')
    }
    pinnedPanel.scrollTop = 0
    // The swap is transitioned with the default-effects tokens, so the return
    // leg needs the transition to finish before the computed color is final.
    await settle(700)
    if (getComputedStyle(pinned).backgroundColor !== restColor) {
      results.push('pinned bar container color did not return at the top')
    }
  } else {
    results.push('no pinned app bar rendered; the pinned probe is vacuous')
  }

  const collapsing = document.querySelector(
    '.m3e-app-bar[data-m3e-scroll-behavior="exitUntilCollapsed"]',
  )
  const collapsingPanel = collapsing?.parentElement
  if (collapsing && collapsingPanel) {
    const expandedRow = collapsing.querySelector('.m3e-app-bar__expanded-row')
    const restHeight = collapsing.getBoundingClientRect().height
    // The example is large flexible with a subtitle: 152px sourced.
    if (Math.abs(restHeight - 152) > 1) {
      results.push(`large flexible bar rests at ${restHeight.toFixed(1)}px, not the sourced 152px`)
    }

    collapsingPanel.scrollTop = 400
    await settle()
    const fraction = getComputedStyle(collapsing)
      .getPropertyValue('--m3e-app-bar-collapsed-fraction')
      .trim()
    if (fraction !== '1') {
      results.push(`collapse fraction is ${fraction || 'unset'} after a deep scroll, not 1`)
    }
    const collapsedHeight = collapsing.getBoundingClientRect().height
    if (Math.abs(collapsedHeight - 64) > 1) {
      results.push(`collapsed bar is ${collapsedHeight.toFixed(1)}px, not the 64px collapsed row`)
    }
    if ((expandedRow?.getBoundingClientRect().height ?? 0) > 0.5) {
      results.push('expanded row did not collapse to zero height')
    }
    if (!collapsing.hasAttribute('data-m3e-collapsed')) {
      results.push('semantics threshold did not cross on a full collapse')
    }
    const collapsedTitle = collapsing.querySelector(
      '.m3e-app-bar__row .m3e-app-bar__title-group',
    )
    if (collapsedTitle && getComputedStyle(collapsedTitle).opacity !== '1') {
      results.push('collapsed title copy is not fully visible at fraction 1')
    }

    collapsingPanel.scrollTop = 0
    await settle()
    if (Math.abs(collapsing.getBoundingClientRect().height - restHeight) > 1) {
      results.push('bar did not restore its expanded height at the top')
    }
    if (collapsing.hasAttribute('data-m3e-collapsed')) {
      results.push('semantics threshold did not cross back at the top')
    }
  } else {
    results.push('no collapsing app bar rendered; the collapse probe is vacuous')
  }

  return results
})

for (const finding of appBarScroll) findings.push(`App Bar scroll: ${finding}`)

// --- Search bar geometry, expansion, and the adaptive swap -------------------
// Everything T47 owns beyond the DOM contract is layout: the 56px full-corner
// field, the 30px avatar, the docked panel landing on the collapsed bar's own
// box, the sourced 2px drop-down gap, the scrim, the scrolled color handoff
// between a search app bar and the field inside it, and the adaptive swap to a
// full-screen surface below 600px. This probe drives all of it in a real
// browser, including a viewport resize.
const searchRest = await page.evaluate(() => {
  const results = []
  const bars = [...document.querySelectorAll('.m3e-search-bar__bar')].filter(
    (bar) => bar.getClientRects().length > 0,
  )
  if (bars.length === 0) {
    results.push('no rendered search bar; the geometry probe is vacuous')
  }
  for (const bar of bars) {
    const box = bar.getBoundingClientRect()
    if (Math.abs(box.height - 56) > 0.6) {
      results.push(`field container is ${box.height.toFixed(1)}px tall, not the sourced 56px`)
    }
    // A full corner is specified far larger than the box and clamps to half
    // the container height when used, so the assertion is on the clamp.
    const radius = parseFloat(getComputedStyle(bar).borderTopLeftRadius)
    if (!(radius >= box.height / 2)) {
      results.push(
        `field corner radius is ${radius.toFixed(1)}px, short of the full-corner ${(box.height / 2).toFixed(1)}px`,
      )
    }
    if (box.width > 720.5) {
      results.push(`field is ${box.width.toFixed(1)}px wide, past the sourced 720px maximum`)
    }
  }

  const avatar = document.querySelector('.m3e-search-bar__avatar')
  if (!avatar || avatar.getClientRects().length === 0) {
    results.push('no rendered avatar slot; the avatar probe is vacuous')
  } else {
    const box = avatar.getBoundingClientRect()
    if (Math.abs(box.width - 30) > 0.6 || Math.abs(box.height - 30) > 0.6) {
      results.push(
        `avatar is ${box.width.toFixed(1)}x${box.height.toFixed(1)}px, not the specified 30x30`,
      )
    }
    if (!(parseFloat(getComputedStyle(avatar).borderTopLeftRadius) >= box.height / 2)) {
      results.push('avatar is not clipped to a full corner')
    }
  }
  return results
})

for (const finding of searchRest) findings.push(`Search geometry: ${finding}`)

// The pinned search app bar recolors itself and the field it carries once its
// own scroll container overlaps it — the only read path for the sourced
// scrolled container role.
const searchAppBarScroll = await page.evaluate(async () => {
  const results = []
  const settle = (extraMs = 60) =>
    new Promise((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(resolve, extraMs))),
    )

  const bar = document.querySelector('.m3e-search-app-bar[data-m3e-scroll-behavior="pinned"]')
  const panel = bar?.parentElement
  const field = bar?.querySelector('.m3e-search-bar__bar')
  if (!bar || !panel || !field) {
    results.push('no pinned search app bar rendered; the scroll probe is vacuous')
    return results
  }

  const restBarColor = getComputedStyle(bar).backgroundColor
  const restFieldColor = getComputedStyle(field).backgroundColor

  panel.scrollTop = 160
  await settle()
  if (!bar.hasAttribute('data-m3e-scrolled')) {
    results.push('search app bar is not marked scrolled after its panel scrolls')
  }
  const barBox = bar.getBoundingClientRect()
  const panelBox = panel.getBoundingClientRect()
  if (Math.abs(barBox.top - panelBox.top) > 1) {
    results.push(
      `search app bar sits ${(barBox.top - panelBox.top).toFixed(1)}px from its scrollport top instead of sticking`,
    )
  }
  if (getComputedStyle(bar).backgroundColor === restBarColor) {
    results.push('search app bar container color did not swap to the on-scroll role')
  }
  if (getComputedStyle(field).backgroundColor === restFieldColor) {
    results.push('field container color did not swap to the scrolled role')
  }

  panel.scrollTop = 0
  // Both swaps are transitioned, so the return leg needs the transition to
  // finish before the computed colors are final.
  await settle(700)
  if (getComputedStyle(bar).backgroundColor !== restBarColor) {
    results.push('search app bar container color did not return at the top')
  }
  if (getComputedStyle(field).backgroundColor !== restFieldColor) {
    results.push('field container color did not return at the top')
  }
  return results
})

for (const finding of searchAppBarScroll) findings.push(`Search app bar scroll: ${finding}`)

// Docked expansion in a window wide enough for it: the panel must land on the
// collapsed field's own box, because that is where the source's popup puts it.
const dividedField = page
  .locator('.search-bar-example__standalone .m3e-search-bar__input')
  .first()
if ((await dividedField.count()) === 0) {
  findings.push('Search docked: the divided search example is missing; the probe is vacuous')
} else {
  await dividedField.click()
  await page.waitForTimeout(400)
  const docked = await page.evaluate(() => {
    const results = []
    const panel = document.querySelector('.m3e-search-bar__panel')
    if (!panel) {
      results.push('no docked panel appeared on expansion')
      return results
    }
    // The in-page bar stays where it was (inert, under the panel), so it is
    // the anchor to compare against — measured now, after the click's own
    // scrolling has settled.
    const anchorEl = document.querySelector(
      '.search-bar-example__standalone .m3e-search-bar__bar',
    )
    const anchor = anchorEl?.getBoundingClientRect()
    const box = panel.getBoundingClientRect()
    if (!anchor) {
      results.push('the in-page field disappeared on expansion; there is nothing to anchor to')
      return results
    }
    if (Math.abs(box.top - anchor.top) > 1.5 || Math.abs(box.left - anchor.left) > 1.5) {
      results.push(
        `docked panel opened at ${box.left.toFixed(1)},${box.top.toFixed(1)} instead of over the field at ${anchor.left.toFixed(1)},${anchor.top.toFixed(1)}`,
      )
    }
    if (Math.abs(box.width - anchor.width) > 1.5) {
      results.push(`docked panel is ${box.width.toFixed(1)}px wide, not the field's own width`)
    }
    if (document.querySelector('.m3e-search-bar__full-screen[open]')) {
      results.push('a full-screen surface opened in a window wide enough to dock')
    }
    // The divided treatment: one container, extra-large corners, a divider.
    const radius = parseFloat(getComputedStyle(panel).borderTopLeftRadius)
    if (Math.abs(radius - 28) > 1) {
      results.push(`divided docked container radius is ${radius.toFixed(1)}px, not 28px`)
    }
    const divider = panel.querySelector('.m3e-search-bar__divider')
    const dividerHeight = divider?.getBoundingClientRect().height ?? 0
    if (dividerHeight < 0.5) {
      results.push('divided treatment rendered no visible divider')
    }
    if (document.querySelector('.m3e-search-bar__scrim')) {
      results.push('the divided treatment dimmed the page, which only the contained one does')
    }
    const results_ = panel.querySelector('.m3e-search-bar__results')
    if ((results_?.getBoundingClientRect().height ?? 0) < 1) {
      results.push('docked results container has no height')
    }
    return results
  })
  for (const finding of docked) findings.push(`Search docked: ${finding}`)
  await page.keyboard.press('Escape')
  await page.waitForTimeout(400)
}

// The contained treatment: a separate drop-down surface below the field, with
// the sourced gap, and a scrim over the page behind it.
const containedField = page.locator('.search-bar-example__panel .m3e-search-bar__input').first()
if ((await containedField.count()) === 0) {
  findings.push('Search contained: the contained search example is missing; the probe is vacuous')
} else {
  await containedField.click()
  await page.waitForTimeout(400)
  const contained = await page.evaluate(() => {
    const results = []
    const panel = document.querySelector('.m3e-search-bar__panel')
    if (!panel) {
      results.push('no docked panel appeared on expansion')
      return results
    }
    const field = panel.querySelector('.m3e-search-bar__bar')
    const dropdown = panel.querySelector('.m3e-search-bar__results')
    if (!field || !dropdown) {
      results.push('the contained panel is missing its field or its drop-down')
      return results
    }
    const gap = dropdown.getBoundingClientRect().top - field.getBoundingClientRect().bottom
    if (Math.abs(gap - 2) > 1) {
      results.push(`drop-down gap is ${gap.toFixed(1)}px, not the sourced 2px`)
    }
    const radius = parseFloat(getComputedStyle(dropdown).borderTopLeftRadius)
    if (Math.abs(radius - 12) > 1) {
      results.push(`drop-down radius is ${radius.toFixed(1)}px, not the sourced 12px`)
    }
    const scrim = document.querySelector('.m3e-search-bar__scrim')
    if (!scrim) {
      results.push('the contained treatment rendered no scrim')
    } else {
      const opacity = parseFloat(getComputedStyle(scrim).opacity)
      if (!(opacity > 0.2)) {
        results.push(`scrim opacity is ${opacity}, so the page behind is not dimmed`)
      }
      const box = scrim.getBoundingClientRect()
      if (box.width < window.innerWidth - 1 || box.height < window.innerHeight - 1) {
        results.push('scrim does not cover the viewport')
      }
    }
    return results
  })
  for (const finding of contained) findings.push(`Search contained: ${finding}`)
  await page.keyboard.press('Escape')
  await page.waitForTimeout(400)
}

// The adaptive rule itself: below Material's compact breakpoint the same bar
// must expand full screen instead of docking.
await page.setViewportSize({ width: 420, height: 900 })
await page.waitForTimeout(300)
const compactField = page.locator('.search-bar-example__standalone .m3e-search-bar__input').first()
if ((await compactField.count()) > 0) {
  await compactField.click()
  await page.waitForTimeout(500)
  const fullScreen = await page.evaluate(() => {
    const results = []
    const dialog = document.querySelector('.m3e-search-bar__full-screen[open]')
    if (!dialog) {
      results.push('a compact window did not swap to the full-screen surface')
      return results
    }
    if (document.querySelector('.m3e-search-bar__panel')) {
      results.push('the docked panel is still mounted in a compact window')
    }
    const box = dialog.getBoundingClientRect()
    if (box.width < window.innerWidth - 1 || box.height < window.innerHeight - 1) {
      results.push(
        `full-screen surface is ${box.width.toFixed(1)}x${box.height.toFixed(1)} in a ${window.innerWidth}x${window.innerHeight} viewport`,
      )
    }
    if (parseFloat(getComputedStyle(dialog).borderTopLeftRadius) > 0.5) {
      results.push('full-screen surface is not squared off')
    }
    const field = dialog.querySelector('.m3e-search-bar__bar')
    if (!field) results.push('the full-screen surface carries no field of its own')
    return results
  })
  for (const finding of fullScreen) findings.push(`Search full screen: ${finding}`)
  await page.keyboard.press('Escape')
  await page.waitForTimeout(300)
} else {
  findings.push('Search full screen: no search field to expand; the probe is vacuous')
}
await page.setViewportSize({ width: 1400, height: 1200 })
await page.waitForTimeout(300)

// --- Badge source geometry --------------------------------------------------
// T43 sizes the small badge 6px on both axes and the large one from a 16px
// minimum that grows with its count, and anchors both at the top-trailing
// corner with the source's own offsets. None of that is visible to jsdom: the
// badge is absolutely positioned, so every assertion here is about a real
// layout box.
const badgeGeometry = await page.evaluate(() => {
  const results = []
  for (const badge of document.querySelectorAll('.m3e-badge')) {
    // An element inside a `display: none` subtree — the contents of a closed
    // `<dialog>`, for instance — generates no boxes at all, so every measurement
    // below would read zero and report a defect the component does not have. A
    // collapsed-but-rendered element still generates a rect, so it is still
    // audited; only genuinely unrendered subtrees are skipped.
    if (badge.getClientRects().length === 0) continue
    const box = badge.getBoundingClientRect()
    const styles = getComputedStyle(badge)
    const large = badge.getAttribute('data-m3e-variant') === 'large'

    if (large) {
      // `defaultMinSize(minWidth = LargeSize, minHeight = LargeSize)`.
      if (box.height < 15.4 || box.width < 15.4) {
        results.push(`large badge ${box.width.toFixed(1)}x${box.height.toFixed(1)} is under 16px`)
      }
      // A wider count must grow the pill, never clip or wrap it.
      if (badge.scrollWidth - Math.ceil(box.width) > 1) {
        results.push(`large badge clips its label at ${box.width.toFixed(1)}px`)
      }
    } else if (Math.abs(box.width - 6) > 0.6 || Math.abs(box.height - 6) > 0.6) {
      results.push(`small badge ${box.width.toFixed(1)}x${box.height.toFixed(1)} is not 6x6`)
    }

    if (/^(?:transparent|rgba\(0, 0, 0, 0\))$/.test(styles.backgroundColor)) {
      results.push('badge paints no container color')
    }
    // `CornerFull` on a 6px dot is a circle; on a 16px pill, a stadium.
    if (Number.parseFloat(styles.borderTopLeftRadius) < box.height / 2 - 0.6) {
      results.push(`badge radius ${styles.borderTopLeftRadius} is not fully rounded`)
    }
  }

  // Placement is a property of the anchor, not the badge alone.
  for (const slot of document.querySelectorAll('.m3e-badge-anchor__badge')) {
    // An element inside a `display: none` subtree — the contents of a closed
    // `<dialog>`, for instance — generates no boxes at all, so every measurement
    // below would read zero and report a defect the component does not have. A
    // collapsed-but-rendered element still generates a rect, so it is still
    // audited; only genuinely unrendered subtrees are skipped.
    if (slot.getClientRects().length === 0) continue
    const anchor = slot.parentElement
    const badge = slot.querySelector('.m3e-badge')
    if (!anchor || !badge) continue
    const anchorBox = anchor.getBoundingClientRect()
    const box = badge.getBoundingClientRect()
    const large = badge.getAttribute('data-m3e-variant') === 'large'
    const rtl = getComputedStyle(anchor).direction === 'rtl'

    // The source places the leading edge at (anchor width - offset), measured
    // from whichever edge is trailing, so this holds in both writing modes.
    const offset = large ? 12 : 6
    const leadingFromTrailingEdge = rtl ? box.right - anchorBox.left : anchorBox.right - box.left
    if (Math.abs(leadingFromTrailingEdge - offset) > 1) {
      results.push(
        `${large ? 'large' : 'small'} badge sits ${leadingFromTrailingEdge.toFixed(1)}px from the trailing edge, not ${offset}px`,
      )
    }

    // y = verticalOffset - badge height, so the bottom lands verticalOffset
    // below the anchor's top edge.
    const bottomBelowTop = box.bottom - anchorBox.top
    const verticalOffset = large ? 14 : 6
    if (Math.abs(bottomBelowTop - verticalOffset) > 1) {
      results.push(
        `${large ? 'large' : 'small'} badge bottom is ${bottomBelowTop.toFixed(1)}px below the anchor top, not ${verticalOffset}px`,
      )
    }

    // The anchor measures its content alone: an out-of-flow badge must never
    // resize it. A small badge is fully inside, so it cannot widen the box
    // either way; a large one is allowed to overhang.
    if (!large && (box.right - anchorBox.right > 0.6 || anchorBox.top - box.top > 0.6)) {
      results.push('small badge escapes the icon bounding box it should sit inside')
    }
  }
  return results
})

for (const finding of badgeGeometry) findings.push(`Badge geometry: ${finding}`)

// --- Slider source geometry -------------------------------------------------
// T39 keeps a 16px track and 4x44px handle inside a minimum 48px target,
// transposes axes for vertical orientation, projects discrete points between
// the 8px corner centers, and clips ticks/stops out of physical thumb gaps.
const sliderGeometry = await page.evaluate(() => {
  const results = []
  for (const slider of document.querySelectorAll('.m3e-slider')) {
    // An element inside a `display: none` subtree — the contents of a closed
    // `<dialog>`, for instance — generates no boxes at all, so every measurement
    // below would read zero and report a defect the component does not have. A
    // collapsed-but-rendered element still generates a rect, so it is still
    // audited; only genuinely unrendered subtrees are skipped.
    if (slider.getClientRects().length === 0) continue
    const root = slider.getBoundingClientRect()
    const track = slider.querySelector('.m3e-slider__track')?.getBoundingClientRect()
    const thumbs = [...slider.querySelectorAll('.m3e-slider__thumb')].map((thumb) =>
      thumb.getBoundingClientRect(),
    )
    const vertical = slider.getAttribute('data-m3e-orientation') === 'vertical'
    const rtl = getComputedStyle(slider).direction === 'rtl'

    if (root.width < 47.5 || root.height < 47.5) {
      results.push(`target ${root.width.toFixed(1)}x${root.height.toFixed(1)}`)
    }
    if (!track) {
      results.push('missing track')
      continue
    }
    const trackThickness = vertical ? track.width : track.height
    if (Math.abs(trackThickness - 16) > 0.6) {
      results.push(`track thickness ${trackThickness.toFixed(1)}px`)
    }
    for (const thumb of thumbs) {
      const main = vertical ? thumb.height : thumb.width
      const cross = vertical ? thumb.width : thumb.height
      if (Math.abs(main - 4) > 0.6 || Math.abs(cross - 44) > 0.6) {
        results.push(
          `${vertical ? 'vertical' : 'horizontal'} handle ` +
            `${thumb.width.toFixed(1)}x${thumb.height.toFixed(1)}`,
        )
      }
      const rootCenter = vertical
        ? root.left + root.width / 2
        : root.top + root.height / 2
      const thumbCenter = vertical
        ? thumb.left + thumb.width / 2
        : thumb.top + thumb.height / 2
      if (Math.abs(rootCenter - thumbCenter) > 1) {
        results.push('handle is not centered on the cross axis')
      }

      const thumbMainCenter = vertical
        ? thumb.top + thumb.height / 2
        : thumb.left + thumb.width / 2
      const segmentBoxes = [
        ...slider.querySelectorAll('.m3e-slider__track-segment'),
      ].map((segment) => segment.getBoundingClientRect())
      const beforeEdges = segmentBoxes
        .map((segment) => (vertical ? segment.bottom : segment.right))
        .filter((edge) => edge <= thumbMainCenter + 0.5)
      const afterEdges = segmentBoxes
        .map((segment) => (vertical ? segment.top : segment.left))
        .filter((edge) => edge >= thumbMainCenter - 0.5)
      const before =
        beforeEdges.length > 0
          ? thumbMainCenter - Math.max(...beforeEdges)
          : undefined
      const after =
        afterEdges.length > 0
          ? Math.min(...afterEdges) - thumbMainCenter
          : undefined
      for (const gap of [before, after]) {
        if (gap === undefined || gap > 16) continue
        if (Math.abs(gap - 8) > 0.75) {
          results.push(`thumb-track gap ${gap.toFixed(1)}px`)
        }
      }
    }

    for (const window of slider.querySelectorAll(
      '.m3e-slider__tick-window,.m3e-slider__stop-window',
    )) {
      const styles = getComputedStyle(window)
      const mask = styles.maskImage || styles.webkitMaskImage
      if (!mask || mask === 'none') {
        results.push('tick/stop physical-gap mask is missing')
      }
    }

    for (const point of slider.querySelectorAll(
      '.m3e-slider__tick,.m3e-slider__stop',
    )) {
      const box = point.getBoundingClientRect()
      const pointCross = vertical
        ? box.left + box.width / 2
        : box.top + box.height / 2
      const trackCross = vertical
        ? track.left + track.width / 2
        : track.top + track.height / 2
      if (Math.abs(pointCross - trackCross) > 0.75) {
        results.push('tick/stop is not centered on the cross axis')
      }
    }

    for (const tick of slider.querySelectorAll('.m3e-slider__tick')) {
      if (vertical) continue
      const fraction = Number(tick.getAttribute('data-m3e-fraction'))
      const expectedOffset = 8 + fraction * (track.width - 16)
      const expected = rtl
        ? track.right - expectedOffset
        : track.left + expectedOffset
      const tickBox = tick.getBoundingClientRect()
      const actual = tickBox.left + tickBox.width / 2
      if (Math.abs(actual - expected) > 0.75) {
        results.push(
          `discrete ${rtl ? 'RTL ' : ''}tick position ` +
            `${actual.toFixed(1)}px, expected ${expected.toFixed(1)}px`,
        )
      }
    }

    if (slider.getAttribute('data-m3e-centered') === 'true') {
      const center = vertical
        ? track.top + track.height / 2
        : track.left + track.width / 2
      const segmentBoxes = [
        ...slider.querySelectorAll('.m3e-slider__track-segment'),
      ].map((segment) => segment.getBoundingClientRect())
      const beforeEdges = segmentBoxes
        .map((segment) => (vertical ? segment.bottom : segment.right))
        .filter((edge) => edge <= center + 0.5)
      const afterEdges = segmentBoxes
        .map((segment) => (vertical ? segment.top : segment.left))
        .filter((edge) => edge >= center - 0.5)
      if (beforeEdges.length > 0 && afterEdges.length > 0) {
        const centerGaps = [
          center - Math.max(...beforeEdges),
          Math.min(...afterEdges) - center,
        ].sort((a, b) => a - b)
        if (
          Math.abs(centerGaps[0]) > 0.75 ||
          Math.abs(centerGaps[1] - 6) > 0.75
        ) {
          results.push(
            `centered virtual-handle gaps ${centerGaps
              .map((gap) => gap.toFixed(1))
              .join('/')}px`,
          )
        }
      }
    }

    const reversedInput = slider.querySelector(
      'input[aria-label="Bottom to top level"]',
    )
    if (reversedInput) {
      const active = slider
        .querySelector('.m3e-slider__track-segment[data-m3e-active="true"]')
        ?.getBoundingClientRect()
      const thumb = thumbs[0]
      if (
        !active ||
        active.top < thumb.top + thumb.height / 2 ||
        Math.abs(active.bottom - track.bottom) > 0.75
      ) {
        results.push('bottom-to-top active track is not painted below its thumb')
      }
    }
  }
  return results
})

for (const finding of sliderGeometry) findings.push(`Slider geometry: ${finding}`)

const focusInput = page.getByRole('slider', { name: /Volume/ }).first()
if ((await focusInput.count()) > 0) {
  const focusRoot = focusInput.locator('..')
  await focusRoot.scrollIntoViewIfNeeded()
  const readFocusGeometry = () =>
    focusRoot.evaluate((slider) => {
      const track = slider.querySelector('.m3e-slider__track')?.getBoundingClientRect()
      const thumb = slider.querySelector('.m3e-slider__thumb')?.getBoundingClientRect()
      const handle = slider.querySelector('.m3e-slider__handle')?.getBoundingClientRect()
      if (!track || !thumb || !handle) return undefined
      const center = thumb.left + thumb.width / 2
      const segments = [
        ...slider.querySelectorAll('.m3e-slider__track-segment'),
      ].map((segment) => segment.getBoundingClientRect())
      const before = Math.max(
        ...segments
          .map((segment) => segment.right)
          .filter((edge) => edge <= center + 0.5),
      )
      const after = Math.min(
        ...segments
          .map((segment) => segment.left)
          .filter((edge) => edge >= center - 0.5),
      )
      return {
        track: [track.left, track.top, track.width, track.height],
        thumb: [thumb.left, thumb.top, thumb.width, thumb.height],
        handleWidth: handle.width,
        gaps: [center - before, after - center],
      }
    })
  const beforeFocus = await readFocusGeometry()
  await focusInput.evaluate((input) => input.focus({ preventScroll: true }))
  await page.waitForTimeout(50)
  const afterFocus = await readFocusGeometry()
  if (!beforeFocus || !afterFocus) {
    findings.push('Slider geometry: focus-invariance probe is missing')
  } else {
    for (const [before, after] of [
      [beforeFocus.track, afterFocus.track],
      [beforeFocus.thumb, afterFocus.thumb],
    ]) {
      if (before.some((value, index) => Math.abs(value - after[index]) > 0.5)) {
        findings.push('Slider geometry: focus moved the track or thumb anchor')
        break
      }
    }
    if (
      beforeFocus.gaps.some((gap) => Math.abs(gap - 8) > 0.75) ||
      afterFocus.gaps.some((gap) => Math.abs(gap - 12) > 0.75)
    ) {
      findings.push(
        `Slider geometry: focus gaps changed from ${beforeFocus.gaps
          .map((gap) => gap.toFixed(1))
          .join('/')} to ${afterFocus.gaps
          .map((gap) => gap.toFixed(1))
          .join('/')}px`,
      )
    }
    if (
      Math.abs(beforeFocus.handleWidth - 4) > 0.75 ||
      Math.abs(afterFocus.handleWidth - 2) > 0.75
    ) {
      findings.push(
        `Slider geometry: focus handle width changed from ` +
          `${beforeFocus.handleWidth.toFixed(1)} to ${afterFocus.handleWidth.toFixed(1)}px`,
      )
    }
  }
  await focusInput.evaluate((input) => input.blur())
}

async function sampleLocatorPixels(locator, points) {
  const screenshot = await locator.screenshot({ animations: 'disabled' })
  return page.evaluate(
    async ({ imageBase64, samplePoints }) => {
      const image = new Image()
      image.src = `data:image/png;base64,${imageBase64}`
      await image.decode()
      const canvas = document.createElement('canvas')
      canvas.width = image.naturalWidth
      canvas.height = image.naturalHeight
      const context = canvas.getContext('2d', { willReadFrequently: true })
      context.drawImage(image, 0, 0)
      return samplePoints.map(({ x, y }) => [
        ...context.getImageData(
          Math.max(0, Math.min(canvas.width - 1, Math.round(x))),
          Math.max(0, Math.min(canvas.height - 1, Math.round(y))),
          1,
          1,
        ).data,
      ])
    },
    {
      imageBase64: screenshot.toString('base64'),
      samplePoints: points,
    },
  )
}

function pixelDistance(first, second) {
  return Math.max(
    Math.abs(first[0] - second[0]),
    Math.abs(first[1] - second[1]),
    Math.abs(first[2] - second[2]),
    Math.abs(first[3] - second[3]),
  )
}

// A DOM rectangle remains present when CSS masks its paint, so two pixel probes
// make the tick-gap assertion physical rather than merely checking declarations.
const centeredSlider = page
  .locator('.slider-example .m3e-slider[data-m3e-centered="true"]')
  .first()
if ((await centeredSlider.count()) > 0) {
  await centeredSlider.scrollIntoViewIfNeeded()
  const probe = await centeredSlider.evaluate((slider) => {
    const root = slider.getBoundingClientRect()
    const track = slider.querySelector('.m3e-slider__track')?.getBoundingClientRect()
    const centerTick = slider
      .querySelector('.m3e-slider__tick[data-m3e-fraction="0.5"]')
      ?.getBoundingClientRect()
    if (!track || !centerTick) return undefined
    const x = centerTick.left + centerTick.width / 2 - root.left
    const y = centerTick.top + centerTick.height / 2 - root.top
    return {
      points: [
        { x: x + 1, y },
        { x: x + 4, y },
      ],
    }
  })
  if (!probe) {
    findings.push('Slider geometry: centered tick-mask pixel probe is missing')
  } else {
    const [maskedCenter, adjacentTrack] = await sampleLocatorPixels(
      centeredSlider,
      probe.points,
    )
    if (pixelDistance(maskedCenter, adjacentTrack) > 12) {
      findings.push(
        'Slider geometry: centered tick still paints inside the 6px virtual-center gap',
      )
    }
  }
}

const narrowSlider = page.getByRole('slider', { name: 'Reading speed' }).locator('..')
if ((await narrowSlider.count()) > 0) {
  await narrowSlider.scrollIntoViewIfNeeded()
  const probe = await narrowSlider.evaluate(async (slider) => {
    slider.style.inlineSize = '48px'
    await new Promise((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(resolve)),
    )
    const root = slider.getBoundingClientRect()
    const nearTick = slider
      .querySelector('.m3e-slider__tick[data-m3e-fraction="0.5"]')
      ?.getBoundingClientRect()
    if (!nearTick) return undefined
    const x = nearTick.left + nearTick.width / 2 - root.left
    const y = nearTick.top + nearTick.height / 2 - root.top
    return {
      points: [
        { x, y },
        { x, y: y - 12 },
      ],
    }
  })
  if (!probe) {
    findings.push('Slider geometry: constrained tick-mask pixel probe is missing')
  } else {
    const [maskedGap, adjacentSurface] = await sampleLocatorPixels(
      narrowSlider,
      probe.points,
    )
    if (pixelDistance(maskedGap, adjacentSurface) > 12) {
      findings.push(
        'Slider geometry: constrained tick still paints inside the physical thumb gap',
      )
    }
  }
}

// --- Carousel arrangement, masking, snapping, and the vertical layout -------
// Everything T48 owns beyond the DOM contract is layout that jsdom cannot see.
// The engine's own numbers are already proven by the 62 ported host cases, so
// these probes check that the engine's output reaches the screen: that items are
// laid out at the arrangement's focal size, that the first item is inset by the
// specified leading padding, that masks are centred and shrink away from the
// focal range, that the snap offsets are real scroll margins a released scroll
// settles to, and that the block-axis and aspect-ratio layouts behave. Each
// reports its own vacuity if what it measures is absent.
//
// A painted edge is the item's *surface* box — which carries the mask and its
// translation — inset by the mask, because the item box itself is deliberately
// untransformed so it can serve as the scroll-snap area.
const carouselHelpers = () => {
  const paintedEdges = (item, container) => {
    const surface = item.querySelector('.m3e-carousel__item-content')
    if (!surface) return undefined
    const box = surface.getBoundingClientRect()
    const styles = getComputedStyle(item)
    const insetStart = parseFloat(styles.getPropertyValue('--m3e-carousel-item-inset-start'))
    const insetEnd = parseFloat(styles.getPropertyValue('--m3e-carousel-item-inset-end'))
    const mask = parseFloat(styles.getPropertyValue('--m3e-carousel-item-current-size'))
    if (![insetStart, insetEnd].every(Number.isFinite)) return undefined
    const origin = container.getBoundingClientRect()
    return {
      start: box.left + insetStart - origin.left,
      end: box.right - insetEnd - origin.left,
      mask,
      layoutSize: box.width,
    }
  }
  return { paintedEdges }
}

const carouselRest = await page.evaluate((helpersSource) => {
  const { paintedEdges } = eval(`(${helpersSource})`)()
  const results = []
  const carousel = document.querySelector('.m3e-carousel[data-example-layout="multiBrowse"]')
  if (!carousel) {
    results.push('no multi-browse carousel rendered; the arrangement probe is vacuous')
    return results
  }

  const focalSize = parseFloat(
    getComputedStyle(carousel).getPropertyValue('--m3e-carousel-item-size'),
  )
  if (!Number.isFinite(focalSize) || focalSize <= 0) {
    results.push('the layout pass wrote no focal item size')
    return results
  }

  const items = [...carousel.querySelectorAll('.m3e-carousel__item')]
  const edges = items.map((item) => paintedEdges(item, carousel))
  const painted = edges.filter(Boolean)
  if (painted.length < 4) {
    results.push(`only ${painted.length} items are painted; the mask probe needs at least four`)
    return results
  }

  // Every item is laid out at the focal size, exactly as Pager gives every page
  // the strategy's itemMainAxisSize.
  for (const edge of painted.slice(0, 4)) {
    if (Math.abs(edge.layoutSize - focalSize) > 0.6) {
      results.push(
        `an item is laid out ${edge.layoutSize.toFixed(1)}px wide, not the arrangement's ${focalSize.toFixed(1)}px`,
      )
      break
    }
  }

  // "Multi-browse carousels have padding on both sides of the container": at rest
  // the first item's painted edge sits at the specified leading padding, which the
  // shifted keyline lists produce rather than real padding.
  const leading = parseFloat(
    getComputedStyle(carousel).getPropertyValue('--m3e-comp-carousel-leading-padding'),
  )
  if (Math.abs(painted[0].start - leading) > 1) {
    results.push(
      `the first item paints ${painted[0].start.toFixed(1)}px from the container, not the specified ${leading}px`,
    )
  }

  // Masks are centred in the item's own box and never grow away from the focal
  // range.
  const visible = painted.filter((edge) => edge.end > 1 && edge.start < carousel.clientWidth - 1)
  for (let index = 1; index < visible.length; index += 1) {
    if (visible[index].mask > visible[index - 1].mask + 0.6) {
      results.push('a masked item is wider than the one nearer the focal range')
      break
    }
  }
  if (!(visible[visible.length - 1].mask < focalSize - 1)) {
    results.push('no visible item is masked, so the keyline range is not being applied')
  }

  const third = items[2]
  const styles = getComputedStyle(third)
  const insetStart = parseFloat(styles.getPropertyValue('--m3e-carousel-item-inset-start'))
  const insetEnd = parseFloat(styles.getPropertyValue('--m3e-carousel-item-inset-end'))
  if (Math.abs(insetStart - insetEnd) > 0.1) {
    results.push(
      `a keyline mask is off-centre: ${insetStart.toFixed(1)}px start against ${insetEnd.toFixed(1)}px end`,
    )
  }
  const surfaceStyles = getComputedStyle(third.querySelector('.m3e-carousel__item-content'))
  if (surfaceStyles.clipPath === 'none') {
    results.push('a masked item has no clip path applied')
  }
  // The item box must stay untransformed: it is the scroll-snap area.
  if (getComputedStyle(third).translate !== 'none') {
    results.push('the item box is translated, so its scroll-snap area moves with the mask')
  }

  // A contained layout ends inside the container; only the uncontained layouts
  // are specified to bleed past it.
  const last = visible[visible.length - 1]
  if (last.end > carousel.clientWidth + 2) {
    results.push('the trailing visible item paints past the container')
  }

  return results
}, carouselHelpers.toString())

for (const finding of carouselRest) findings.push(`Carousel arrangement: ${finding}`)

// Snapping is native: the keyline snap offset is a real scroll margin, and the
// container must rest on a keyline position rather than wherever the mask left it.
const carouselSnap = await page.evaluate(async () => {
  const results = []
  const settle = (extraMs = 260) =>
    new Promise((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(resolve, extraMs))),
    )

  const carousel = document.querySelector('.m3e-carousel[data-example-layout="multiBrowse"]')
  if (!carousel) {
    results.push('no multi-browse carousel rendered; the snap probe is vacuous')
    return results
  }
  if (getComputedStyle(carousel).scrollSnapType === 'none') {
    results.push('a snap-scrolling carousel declares no scroll-snap type')
  }
  const item = carousel.querySelector('.m3e-carousel__item')
  if (!item || getComputedStyle(item).scrollSnapAlign === 'none') {
    results.push('carousel items declare no snap alignment')
    return results
  }

  // Mandatory snapping resolves at rest. A carousel that has never been scrolled
  // must sit exactly at its first item's snap position, which is zero for a
  // start-aligned arrangement — if the mask moved the snap area, the browser
  // would have drifted away from it.
  await settle()
  if (Math.abs(carousel.scrollLeft) > 0.5) {
    results.push(
      `an untouched snap carousel rests at ${carousel.scrollLeft.toFixed(1)}px instead of its first snap position`,
    )
  }

  const focalSize = parseFloat(
    getComputedStyle(carousel).getPropertyValue('--m3e-carousel-item-size'),
  )
  const spacing = parseFloat(getComputedStyle(carousel).columnGap) || 0
  const stride = focalSize + spacing

  carousel.scrollLeft = stride * 3
  await settle()
  const rested = carousel.scrollLeft
  const nearestIndex = Math.round(rested / stride)
  if (Math.abs(rested - nearestIndex * stride) > 2) {
    results.push(
      `a snap carousel rested ${Math.abs(rested - nearestIndex * stride).toFixed(1)}px off the nearest keyline`,
    )
  }
  // Masks must have followed the scroll.
  const focal = [...carousel.querySelectorAll('.m3e-carousel__item')][nearestIndex]
  if (focal) {
    const mask = parseFloat(
      getComputedStyle(focal).getPropertyValue('--m3e-carousel-item-current-size'),
    )
    if (!(mask > focalSize - 20)) {
      results.push(`after scrolling, the focal item is masked to ${mask.toFixed(1)}px`)
    }
  }
  carousel.scrollLeft = 0
  await settle()

  const free = document.querySelector('.m3e-carousel[data-example-layout="uncontained"]')
  if (!free) {
    results.push('no uncontained carousel rendered; the free-scroll probe is vacuous')
  } else if (getComputedStyle(free).scrollSnapType !== 'none') {
    results.push('the uncontained layout snaps, but the specification recommends standard scrolling')
  }

  return results
})

for (const finding of carouselSnap) findings.push(`Carousel snapping: ${finding}`)

// The full-screen layout is the same engine on the block axis: one edge-to-edge
// item, and scrolling moves vertically rather than horizontally.
const carouselFullScreen = await page.evaluate(async () => {
  const results = []
  const settle = (extraMs = 260) =>
    new Promise((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(resolve, extraMs))),
    )

  const carousel = document.querySelector('.m3e-carousel[data-example-layout="fullScreen"]')
  if (!carousel) {
    results.push('no full-screen carousel rendered; the vertical probe is vacuous')
    return results
  }
  if (getComputedStyle(carousel).scrollSnapType.split(' ')[0] !== 'y') {
    results.push('the full-screen layout does not snap its block axis, which the specification requires')
  }
  const surface = carousel.querySelector('.m3e-carousel__item .m3e-carousel__item-content')
  if (!surface) {
    results.push('the full-screen carousel rendered no item surface')
    return results
  }
  const containerBox = carousel.getBoundingClientRect()
  const box = surface.getBoundingClientRect()
  if (Math.abs(box.width - containerBox.width) > 1) {
    results.push(
      `the full-screen item is ${box.width.toFixed(1)}px wide against a ${containerBox.width.toFixed(1)}px container, not edge to edge`,
    )
  }
  if (Math.abs(box.height - containerBox.height) > 1) {
    results.push('the full-screen item does not fill the container height')
  }
  if (carousel.scrollHeight <= carousel.clientHeight + 1) {
    results.push('the full-screen carousel does not scroll its block axis')
  }
  const before = carousel.scrollTop
  carousel.scrollTop = containerBox.height
  await settle()
  if (carousel.scrollTop <= before) {
    results.push('the full-screen carousel did not move on the block axis')
  }
  if (Math.abs(carousel.scrollLeft) > 0.5) {
    results.push('the full-screen carousel scrolls its inline axis as well as its block axis')
  }
  carousel.scrollTop = 0
  await settle()
  return results
})

for (const finding of carouselFullScreen) findings.push(`Carousel full-screen: ${finding}`)

// The multi-aspect layout sizes each item from its own ratio and parallaxes the
// media inside the mask rather than moving the item's box.
const carouselMultiAspect = await page.evaluate(async () => {
  const results = []
  const settle = (extraMs = 260) =>
    new Promise((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(resolve, extraMs))),
    )

  const carousel = document.querySelector('.m3e-carousel[data-example-layout="multiAspect"]')
  if (!carousel) {
    results.push('no multi-aspect carousel rendered; the ratio probe is vacuous')
    return results
  }
  const items = [...carousel.querySelectorAll('.m3e-carousel__item')]
  if (items.length < 3) {
    results.push('the multi-aspect carousel rendered too few items to compare ratios')
    return results
  }
  for (const item of items.slice(0, 3)) {
    const box = item.getBoundingClientRect()
    const declared = parseFloat(
      getComputedStyle(item).getPropertyValue('--m3e-carousel-item-aspect'),
    )
    if (!Number.isFinite(declared)) {
      results.push('a multi-aspect item declares no ratio')
      break
    }
    if (Math.abs(box.width / box.height - declared) > 0.05) {
      results.push(
        `a multi-aspect item renders at ${(box.width / box.height).toFixed(2)} against its declared ${declared.toFixed(2)}`,
      )
      break
    }
  }
  const widths = new Set(
    items.slice(0, 3).map((item) => Math.round(item.getBoundingClientRect().width)),
  )
  if (widths.size < 2) {
    results.push('every multi-aspect item rendered the same width, so no ratio is being applied')
  }

  // This is the one layout with no strategy to fold its padding into, so the
  // measurement table's leading padding is real padding here.
  const leading = parseFloat(
    getComputedStyle(carousel).getPropertyValue('--m3e-comp-carousel-leading-padding'),
  )
  const firstStart =
    items[0].getBoundingClientRect().left - carousel.getBoundingClientRect().left
  if (Math.abs(firstStart - leading) > 1) {
    results.push(
      `the first multi-aspect item starts ${firstStart.toFixed(1)}px in, not the specified ${leading}px`,
    )
  }

  carousel.scrollLeft = items[1].getBoundingClientRect().width
  await settle()
  const first = items[0]
  const media = first.querySelector('.m3e-carousel__item-media')
  const surface = first.querySelector('.m3e-carousel__item-content')
  const parallax = parseFloat(
    getComputedStyle(first).getPropertyValue('--m3e-carousel-item-parallax'),
  )
  if (!Number.isFinite(parallax) || parallax === 0) {
    results.push('a scrolled multi-aspect item has no parallax')
  }
  if (media && getComputedStyle(media).translate === 'none') {
    results.push('the multi-aspect parallax is not applied to the item media')
  }
  if (surface && getComputedStyle(surface).clipPath === 'none') {
    results.push('a scrolled multi-aspect item has no mask')
  }
  carousel.scrollLeft = 0
  await settle()
  return results
})

for (const finding of carouselMultiAspect) findings.push(`Carousel multi-aspect: ${finding}`)

// The adaptive-content rule is CSS, so it has to be measured. It is also a *fade*,
// so "hidden" is an opacity near zero rather than an absent box — an earlier version
// of this probe asked `getClientRects()`, which a faded element still has, and so it
// could only ever have passed against a `display: none` switch. The substance of the
// rule is what is checked: a focal item shows everything, a medium item has lost its
// title, a small item has lost both, and the title always leads the short label.
const carouselAdaptiveContent = await page.evaluate(async () => {
  const results = []
  const carousel = document.querySelector('.m3e-carousel[data-example-layout="multiBrowse"]')
  if (!carousel) {
    results.push('no multi-browse carousel rendered; the adaptive-content probe is vacuous')
    return results
  }
  const items = [...carousel.querySelectorAll('.m3e-carousel__item')]
  const buckets = items.map((item) => item.dataset.m3eSize).filter(Boolean)
  for (const required of ['large', 'medium', 'small']) {
    if (!buckets.includes(required)) {
      results.push(`no item was bucketed ${required}; buckets were ${buckets.join(', ')}`)
      return results
    }
  }
  const VISIBLE = 0.5
  const GONE = 0.1
  // Effective visibility, so that a `display: none` implementation is scored as
  // hidden by the rule checks rather than as fully opaque. That keeps the rule
  // checks about the specification's outcome and leaves the fade *mechanism* to the
  // sweep at the end, so the two can fail independently.
  const alphaOf = (element) => {
    const styles = getComputedStyle(element)
    if (styles.display === 'none' || styles.visibility === 'hidden') return 0
    return Number(styles.opacity)
  }
  let checked = 0
  for (const item of items) {
    const bucket = item.dataset.m3eSize
    const title = item.querySelector('[data-m3e-carousel-hide="medium"]')
    const year = item.querySelector('[data-m3e-carousel-hide="small"]')
    if (!title || !year || !bucket) continue
    checked += 1
    const titleAlpha = alphaOf(title)
    const yearAlpha = alphaOf(year)
    // Whatever the widths, the title may never outlast the short label.
    if (titleAlpha > yearAlpha + 0.01) {
      results.push(
        `a ${bucket} item shows its title more strongly than its label (${titleAlpha.toFixed(2)} vs ${yearAlpha.toFixed(2)})`,
      )
      break
    }
    if (bucket === 'large' && !(titleAlpha >= VISIBLE && yearAlpha >= VISIBLE)) {
      results.push(
        `a large item hides content the specification keeps (title ${titleAlpha.toFixed(2)}, label ${yearAlpha.toFixed(2)})`,
      )
      break
    }
    if (bucket === 'medium' && titleAlpha > GONE) {
      results.push(
        `a medium item still shows the title the specification hides (opacity ${titleAlpha.toFixed(2)})`,
      )
      break
    }
    if (bucket === 'small' && (titleAlpha > GONE || yearAlpha > GONE)) {
      results.push(
        `a small item still shows content the specification withdraws (title ${titleAlpha.toFixed(2)}, label ${yearAlpha.toFixed(2)})`,
      )
      break
    }
  }
  if (checked === 0) {
    results.push('no item carried adaptive content; the adaptive-content probe is vacuous')
  }
  // Every rule above would also pass against a `display: none` switch, so assert the
  // mechanism separately. At rest each item sits exactly on a keyline and none is
  // mid-transition, which is why this has to sweep rather than sample.
  if (results.length === 0) {
    const restore = carousel.scrollLeft
    const snap = carousel.style.scrollSnapType
    carousel.style.scrollSnapType = 'none'
    let intermediate = 0
    for (let x = restore; x <= restore + 240; x += 4) {
      carousel.scrollLeft = x
      await new Promise((resolve) => requestAnimationFrame(() => resolve()))
      for (const item of carousel.querySelectorAll('.m3e-carousel__item')) {
        const title = item.querySelector('[data-m3e-carousel-hide="medium"]')
        if (!title) continue
        const alpha = alphaOf(title)
        if (alpha > GONE && alpha < VISIBLE) intermediate += 1
      }
    }
    carousel.scrollLeft = restore
    if (snap) carousel.style.scrollSnapType = snap
    else carousel.style.removeProperty('scroll-snap-type')
    await new Promise((resolve) => requestAnimationFrame(() => resolve()))
    if (intermediate === 0) {
      results.push(
        'no marked content took an intermediate opacity anywhere in a 240px sweep, so it is switching rather than fading',
      )
    }
  }
  return results
})

for (const finding of carouselAdaptiveContent) findings.push(`Carousel adaptive content: ${finding}`)

// `rememberMaskShape` builds the item shape at the mask rect's size, so a masked
// item is a rounded rectangle of the clipped size — its corners travel with the
// mask instead of being sliced off by it. A bare `inset()` cuts a sharp-cornered
// rectangle through `border-radius` and every masked item paints hard-square,
// which no jsdom test can see: this reads the *computed* clip, so a theme whose
// shape role fails to resolve fails here too, not only a missing `round` keyword.
const carouselMaskShape = await page.evaluate(() => {
  const results = []
  const carousel = document.querySelector('.m3e-carousel[data-example-layout="multiBrowse"]')
  if (!carousel) {
    results.push('no multi-browse carousel rendered; the mask-shape probe is vacuous')
    return results
  }
  let masked = 0
  for (const item of carousel.querySelectorAll('.m3e-carousel__item')) {
    const content = item.querySelector('.m3e-carousel__item-content')
    if (!content) continue
    const clip = getComputedStyle(content).clipPath
    if (!clip || clip === 'none' || !clip.startsWith('inset(')) continue
    // Only items the mask actually cuts prove anything about the mask's corners.
    const insets = [...clip.matchAll(/(-?[\d.]+)px/g)].map((m) => Number.parseFloat(m[1]))
    const round = clip.includes('round') ? clip.slice(clip.indexOf('round')) : null
    const cut = insets.slice(0, 4).some((value) => value > 0.5)
    if (!cut) continue
    masked += 1
    if (round === null) {
      results.push(`a masked item clips with no round component: ${clip}`)
      break
    }
    const radii = [...round.matchAll(/([\d.]+)px/g)].map((m) => Number.parseFloat(m[1]))
    if (radii.length === 0 || radii.every((r) => r <= 0.5)) {
      results.push(`a masked item's mask has no corner radius: ${clip}`)
      break
    }
  }
  if (masked === 0) {
    results.push('no item was masked; the mask-shape probe is vacuous')
  }
  return results
})

for (const finding of carouselMaskShape) findings.push(`Carousel mask shape: ${finding}`)

// --- Tabs: the indicator in a scrolled row, and the scoped selection scroll --
// The indicator is absolutely positioned inside the scrollable tablist, so it
// lives in the scrolled content's coordinate space, not the visible box's.
// T56 repaired the measurement to add the row's scrollLeft (raw, so RTL's
// negative values work unchanged) and anchored the indicator at the physical
// left edge; jsdom cannot see either, so this probe re-measures in a really
// scrolled row, in both directions. It also proves selecting a tab scrolls
// only the row itself: the previous scrollIntoView walked every scrollable
// ancestor, so selecting a tab could yank the page. The unrepaired component
// misplaced the indicator by exactly the row's scroll distance, so the 1.5px
// tolerance is far below the defect it guards against.
const tabsScrolledIndicator = await page.evaluate(async () => {
  const results = []
  const frame = () => new Promise((resolve) => requestAnimationFrame(resolve))
  // The indicator transitions on a projected spring and the centering scroll
  // is smooth, so wait for its viewport rect to stop moving rather than
  // guessing a duration.
  const settled = async (element) => {
    let previous = null
    for (let ticks = 0; ticks < 240; ticks += 1) {
      await frame()
      const box = element.getBoundingClientRect()
      const key = `${box.left.toFixed(2)},${box.width.toFixed(2)}`
      if (previous === key) {
        await frame()
        const again = element.getBoundingClientRect()
        if (`${again.left.toFixed(2)},${again.width.toFixed(2)}` === key) return
      }
      previous = key
    }
  }

  const list = document.querySelector('.m3e-tabs__list[data-m3e-scrollable="true"]')
  const indicator = list?.querySelector('.m3e-tabs__indicator')
  if (!list || !indicator) {
    results.push('no scrollable tab row rendered; the probe is vacuous')
    return results
  }
  if (list.scrollWidth - list.clientWidth < 60) {
    results.push('the scrollable tab row does not overflow; the probe is vacuous')
    return results
  }

  const ancestors = []
  for (let node = list.parentElement; node; node = node.parentElement) ancestors.push(node)
  const ancestorScroll = () =>
    ancestors.map((node) => `${node.scrollLeft},${node.scrollTop}`).join(' ')

  const misalignment = () => {
    const selected = list.querySelector('.m3e-tabs__tab[data-m3e-selected="true"]')
    const target = selected?.querySelector('.m3e-tabs__tab-content')
    if (!target) return null
    const indicatorBox = indicator.getBoundingClientRect()
    const targetBox = target.getBoundingClientRect()
    return { left: indicatorBox.left - targetBox.left, width: indicatorBox.width - targetBox.width }
  }
  // Only button tabs are probe-safe: the example's href tab would move the
  // URL hash. A selection while the row is scrolled is exactly the state the
  // defect corrupted, since the re-measure then runs at a nonzero scrollLeft.
  const unselectedButton = () =>
    [...list.querySelectorAll('button.m3e-tabs__tab:not([disabled])')].find(
      (tab) => tab.getAttribute('data-m3e-selected') !== 'true',
    )

  const initiallySelected = list.querySelector('.m3e-tabs__tab[data-m3e-selected="true"]')
  const pageBefore = ancestorScroll()
  list.scrollLeft = 80
  await frame()
  const next = unselectedButton()
  if (!next) {
    results.push('no unselected button tab to select; the probe is vacuous')
    return results
  }
  next.click()
  await settled(indicator)
  const ltr = misalignment()
  if (!ltr) {
    results.push('no selected tab content to compare against after an LTR selection')
  } else {
    if (Math.abs(ltr.left) > 1.5) {
      results.push(`scrolled-row indicator sits ${ltr.left.toFixed(1)}px from its tab's content`)
    }
    if (Math.abs(ltr.width) > 1.5) {
      results.push(`scrolled-row indicator is ${ltr.width.toFixed(1)}px off its content's width`)
    }
  }
  if (ancestorScroll() !== pageBefore) {
    results.push('selecting a tab scrolled an ancestor of the row')
  }

  // RTL: the same geometry with the row's scroll running 0-to-negative. The
  // physical-left anchor plus the raw signed scrollLeft must keep the
  // indicator under its tab; the pre-T56 logical anchor pushed it off the
  // row's right edge instead.
  const section = list.closest('section') ?? document.documentElement
  const previousDir = section.getAttribute('dir')
  section.setAttribute('dir', 'rtl')
  await frame()
  list.scrollLeft = -80
  await frame()
  if (list.scrollLeft >= 0) {
    results.push('the RTL row did not take a negative scrollLeft; the RTL leg is vacuous')
  } else {
    const rtlNext = unselectedButton()
    if (!rtlNext) {
      results.push('no unselected button tab for the RTL leg; it is vacuous')
    } else {
      rtlNext.click()
      await settled(indicator)
      const rtl = misalignment()
      if (!rtl) {
        results.push('no selected tab content to compare against after an RTL selection')
      } else {
        if (Math.abs(rtl.left) > 1.5) {
          results.push(`RTL indicator sits ${rtl.left.toFixed(1)}px from its tab's content`)
        }
        if (Math.abs(rtl.width) > 1.5) {
          results.push(`RTL indicator is ${rtl.width.toFixed(1)}px off its content's width`)
        }
      }
    }
  }

  if (previousDir === null) section.removeAttribute('dir')
  else section.setAttribute('dir', previousDir)
  if (initiallySelected instanceof HTMLButtonElement) initiallySelected.click()
  list.scrollLeft = 0
  await settled(indicator)
  return results
})

for (const finding of tabsScrolledIndicator) findings.push(`Tabs indicator: ${finding}`)

// --- Carousel: internal stacking must not leak into the page ----------------
// The parallax paint pass stacks items with z-index values up to 1000. In the
// source that is Modifier.zIndex, which only compares siblings inside the
// carousel's own layout node; on the web the ordering must be contained by a
// stacking context on the carousel, or it joins the page's own and the
// carousel paints over any consumer chrome below z-index 1000 (T57: the
// documentation site's sticky header, at z-index 20, scrolled behind a
// carousel). The playground has no sticky chrome, so the probe supplies a
// stand-in: a fixed overlay at the chrome-typical z-index 20 laid over the
// carousel's box, which must win every elementFromPoint sample against the
// unrepaired build's z-1000 items.
const carouselStacking = await page.evaluate(async () => {
  const results = []
  const carousel = document.querySelector('.m3e-carousel')
  if (!carousel || carousel.getClientRects().length === 0) {
    results.push('no carousel rendered; the stacking probe is vacuous')
    return results
  }
  // elementFromPoint only answers inside the viewport, and the carousel
  // examples sit below the fold at the audit viewport.
  const pageScrollBefore = window.scrollY
  carousel.scrollIntoView({ block: 'center', behavior: 'instant' })
  await new Promise((resolve) =>
    requestAnimationFrame(() => requestAnimationFrame(resolve)),
  )
  const box = carousel.getBoundingClientRect()
  const overlay = document.createElement('div')
  overlay.style.cssText =
    `position: fixed; left: ${box.left}px; top: ${box.top}px; ` +
    `width: ${box.width}px; height: ${Math.min(48, box.height)}px; z-index: 20;`
  document.body.append(overlay)
  try {
    const y = box.top + Math.min(48, box.height) / 2
    let itemHits = 0
    let overlayHits = 0
    for (let i = 0; i < 16; i += 1) {
      const x = box.left + ((i + 0.5) / 16) * box.width
      const hit = document.elementFromPoint(x, y)
      if (hit === overlay) overlayHits += 1
      else if (carousel.contains(hit)) itemHits += 1
    }
    if (itemHits > 0) {
      results.push(
        `${itemHits}/16 samples hit carousel content through z-index 20 chrome — item stacking leaks into the page`,
      )
    } else if (overlayHits === 0) {
      // Neither the stand-in nor carousel content was ever topmost: the
      // samples missed both (e.g. landed outside the viewport), so the
      // probe proved nothing either way.
      results.push('the chrome stand-in was never the topmost hit; the stacking probe is vacuous')
    }
  } finally {
    overlay.remove()
    window.scrollTo(0, pageScrollBefore)
  }
  return results
})

for (const finding of carouselStacking) findings.push(`Carousel stacking: ${finding}`)

await browser.close()
server.close()

if (findings.length > 0) {
  process.stderr.write(
    `Rendering audit findings:\n${findings.map((line) => `  - ${line}`).join('\n')}\n`,
  )
  process.exit(1)
}

process.stdout.write(
  'Rendering audit passed: no clipped elevation shadows, undersized interactive targets outside ' +
    'the recorded exemptions, painted pixels outside an overlay input\'s hit surface, or ' +
    'Split Button/Chip/List Item/Slider/Divider/Badge/Bottom Sheet/App Bar/Search/Carousel/Tabs '  +
    'source-geometry defects\n',
)
