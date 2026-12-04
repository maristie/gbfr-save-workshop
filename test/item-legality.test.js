import test from 'node:test'
import assert from 'node:assert/strict'

import { INVENTORY_CATALOG } from '../src/inventory-catalog.js'
import { SUMMON_CATALOG } from '../src/summon-catalog.js'
import {
  checkInventoryAdditionProducibility,
  checkSummonAdditionProducibility,
} from '../src/item-legality.js'

const EMPTY_HASH = 0x887ae0b0

function sigilByHash(hash) {
  const item = INVENTORY_CATALOG.sigils.find((entry) => Number(entry.hash) === hash)
  assert.ok(item, `expected Sigil ${hash.toString(16)} in catalog`)
  return item
}

function sigilAddition(item, { level = 15, secondaryHash = null, primaryLevel = level } = {}) {
  return {
    kind: 'sigil',
    hash: Number(item.hash),
    level,
    lanes: [
      { hash: Number(item.primaryTraitHash), level: primaryLevel },
      secondaryHash === null
        ? { hash: EMPTY_HASH, level: 0 }
        : { hash: Number(secondaryHash), level },
    ],
  }
}

function summonAddition(summon, { mainLevel, field1460 = 0 } = {}) {
  const mainRule = summon.mainTraits[0]
  const bonusRule = summon.bonuses[0]
  return {
    typeHash: Number(summon.hash),
    mainTraitHash: Number(mainRule.hash),
    mainLevel: mainLevel ?? mainRule.levels[0],
    bonusHash: Number(bonusRule.hash),
    bonusLevel: bonusRule.levels[0],
    field1460,
  }
}

test('cataloged single-trait Sigil patterns match', () => {
  const item = INVENTORY_CATALOG.sigils.find((entry) => !entry.name.endsWith('+')
    && !entry.fixedSecondary
    && entry.secondaryTraitHashes.length === 0)

  assert.ok(item, 'expected a cataloged single-trait Sigil')
  assert.deepEqual(checkInventoryAdditionProducibility(sigilAddition(item)), {
    status: 'match',
    message: 'The Sigil matches a cataloged single-trait pattern.',
  })
  const otherTrait = INVENTORY_CATALOG.traits.find((trait) => Number(trait.hash) !== Number(item.primaryTraitHash))
  assert.ok(otherTrait, 'expected a trait different from the Sigil primary trait')
  assert.equal(checkInventoryAdditionProducibility({
    ...sigilAddition(item),
    lanes: [
      { hash: Number(otherTrait.hash), level: 15 },
      { hash: EMPTY_HASH, level: 0 },
    ],
  }).status, 'conflict')
})

test('fixed-secondary Sigils match only with their required secondary trait', () => {
  const item = INVENTORY_CATALOG.sigils.find((entry) => entry.fixedSecondary)

  assert.ok(item, 'expected a cataloged fixed-secondary Sigil')
  assert.equal(
    checkInventoryAdditionProducibility(sigilAddition(item, { secondaryHash: item.secondaryTraitHashes[0] })).status,
    'match',
  )
  assert.equal(checkInventoryAdditionProducibility(sigilAddition(item)).status, 'conflict')
})

test('a selectable + Sigil below level 11 is a known conflict', () => {
  const item = INVENTORY_CATALOG.sigils.find((entry) => entry.name.endsWith('+')
    && !entry.fixedSecondary
    && entry.secondaryTraitHashes.length > 0)

  assert.ok(item, 'expected a selectable-secondary + Sigil')
  assert.equal(checkInventoryAdditionProducibility(sigilAddition(item, {
    level: 10,
    secondaryHash: item.secondaryTraitHashes[0],
  })).status, 'conflict')
})

test('secondary traits outside a selectable Sigil’s natural pool need review', () => {
  const item = INVENTORY_CATALOG.sigils.find((entry) => !entry.fixedSecondary
    && entry.secondaryTraitHashes.length > 0
    && INVENTORY_CATALOG.traits.some((trait) => Number(trait.hash) !== Number(entry.primaryTraitHash)
      && !entry.secondaryTraitHashes.includes(trait.hash)))
  assert.ok(item, 'expected a Sigil with an incomplete natural pool')
  const secondary = INVENTORY_CATALOG.traits.find((trait) => Number(trait.hash) !== Number(item.primaryTraitHash)
    && !item.secondaryTraitHashes.includes(trait.hash))

  assert.ok(secondary, 'expected a cataloged trait outside the natural pool')
  assert.equal(checkInventoryAdditionProducibility(sigilAddition(item, {
    secondaryHash: secondary.hash,
  })).status, 'review')
})

test('Sigil and trait level mismatches need review', () => {
  const item = INVENTORY_CATALOG.sigils.find((entry) => !entry.name.endsWith('+')
    && !entry.fixedSecondary
    && entry.secondaryTraitHashes.length === 0)

  assert.ok(item, 'expected a cataloged single-trait Sigil')
  assert.equal(checkInventoryAdditionProducibility(sigilAddition(item, { primaryLevel: 14 })).status, 'review')
})

test('synthesis permits same-category and duplicate traits outside natural pools', () => {
  const aegis = sigilByHash(0x9c2399da)
  for (const secondaryHash of [0xe0abfdfe, 0xf372f096, 0xa898e283]) {
    for (const level of [11, 12, 13, 14, 15]) {
      assert.deepEqual(checkInventoryAdditionProducibility(sigilAddition(aegis, { level, secondaryHash })), {
        status: 'match',
        message: 'The trait pair and Sigil type match a cataloged Sigil Synthesis route.',
      })
    }
  }
  assert.equal(checkInventoryAdditionProducibility(sigilAddition(aegis, {
    level: 10, secondaryHash: 0xf372f096,
  })).status, 'conflict')
  assert.equal(checkInventoryAdditionProducibility(sigilAddition(aegis, {
    secondaryHash: 0xf372f096, primaryLevel: 14,
  })).status, 'review')
})

test('synthesis can override the fixed secondary on its exact output template', () => {
  // Damage Cap's synthesis output is a naturally fixed ATK variant, rather
  // than the selectable-secondary Damage Cap V+ hash.
  const damageCap = sigilByHash(0xb0cb5c64)
  assert.equal(damageCap.fixedSecondary, true)
  for (const secondaryHash of [0x57ab5b10, 0x2fc8fbff, 0xdc584f60]) {
    assert.equal(checkInventoryAdditionProducibility(sigilAddition(damageCap, { secondaryHash })).status, 'match')
  }
  assert.equal(checkInventoryAdditionProducibility(sigilAddition(sigilByHash(0x54d8ea04), {
    secondaryHash: 0x57ab5b10,
  })).status, 'review')
  assert.equal(checkInventoryAdditionProducibility(sigilAddition(sigilByHash(0x36e1c7fc), {
    secondaryHash: 0x57ab5b10,
  })).status, 'conflict')
  assert.equal(checkInventoryAdditionProducibility(sigilAddition(damageCap)).status, 'conflict')
})

test('synthesis supports Improved Dodge and current Celestial, Fatebreaker, and Divergence outputs', () => {
  for (const hash of [0x02c1d304, 0xe14e1598, 0x1a5f39d2, 0xf1d8f754]) {
    assert.equal(checkInventoryAdditionProducibility(sigilAddition(sigilByHash(hash), {
      secondaryHash: 0x57ab5b10,
    })).status, 'match')
  }
})

test('synthesis does not grant every known trait or every + template a route', () => {
  const aegis = sigilByHash(0x9c2399da)
  for (const secondaryHash of [0x4c588c27, 0xee85cd1f, 0xdbe1d775, 0xdeadbeef]) {
    assert.equal(checkInventoryAdditionProducibility(sigilAddition(aegis, { secondaryHash })).status, 'review')
  }
  // IV+ and War Elemental+ are not synthesis outputs, even at level 15.
  for (const hash of [0x72466f3c, 0x00612b10]) {
    assert.equal(checkInventoryAdditionProducibility(sigilAddition(sigilByHash(hash), {
      secondaryHash: 0x57ab5b10,
    })).status, 'review')
  }
})

test('a Ver. 2.1.1 synthesis pair that inputs only carry together needs review', () => {
  // Path to Mastery occurs on synthesis inputs only as the fixed secondary of
  // Supplementary Damage V+ 0x1E2EBC39. The English notes would block
  // {Supplementary DMG, Path to Mastery}; the Japanese notes would allow it.
  const pathToMastery = 0x5e422ae5
  const supplementaryDamage = 0x57ab5b10
  const expected = {
    status: 'review',
    message: 'Ver. 2.1.1 changed how Sigil Synthesis picks traits, and the English and Japanese notes describe the rule differently. Cataloged synthesis inputs carry this trait pair only together, so whether synthesis can still create it is unconfirmed. Sigils synthesized before Ver. 2.1.1 may have it.',
  }
  assert.deepEqual(checkInventoryAdditionProducibility(sigilAddition(sigilByHash(0x2e3351e3), {
    secondaryHash: supplementaryDamage,
  })), expected)
  assert.deepEqual(checkInventoryAdditionProducibility(sigilAddition(sigilByHash(0xe0294510), {
    secondaryHash: pathToMastery,
  })), expected)

  // The natural fixed-secondary drop and other synthesis pairs are unaffected.
  assert.equal(checkInventoryAdditionProducibility(sigilAddition(sigilByHash(0x1e2ebc39), {
    secondaryHash: pathToMastery,
  })).status, 'match')
  for (const secondaryHash of [pathToMastery, 0xdc584f60]) {
    assert.equal(checkInventoryAdditionProducibility(sigilAddition(sigilByHash(0x2e3351e3), {
      secondaryHash,
    })).status, 'match')
  }
})

test('Wrightstone level caps are enforced and otherwise incomplete bonus pools need review', () => {
  const item = INVENTORY_CATALOG.wrightstones[0]
  assert.ok(item, 'expected a cataloged Wrightstone')
  const bonusTraits = INVENTORY_CATALOG.traits.slice(0, 2).map((trait) => Number(trait.hash))
  const levels = [20, 15, 10]
  const addition = {
    kind: 'wrightstone',
    hash: Number(item.hash),
    lanes: [
      { hash: Number(item.primaryTraitHash), level: levels[0] },
      { hash: bonusTraits[0], level: levels[1] },
      { hash: bonusTraits[1], level: levels[2] },
    ],
  }

  assert.equal(checkInventoryAdditionProducibility(addition).status, 'review')
  for (const [index, cap] of [20, 15, 10].entries()) {
    const overCap = {
      ...addition,
      lanes: addition.lanes.map((lane, laneIndex) => ({
        ...lane,
        level: laneIndex === index ? cap + 1 : lane.level,
      })),
    }
    assert.equal(checkInventoryAdditionProducibility(overCap).status, 'conflict')
  }
})

test('cataloged summon rolls need review until their reward route and field 1460 are verified', () => {
  const summon = SUMMON_CATALOG.summons[0]
  assert.ok(summon, 'expected a cataloged summon')
  assert.equal(checkSummonAdditionProducibility(summonAddition(summon)).status, 'review')
})

test('summon rolls outside their cataloged pool and invalid field 1460 values conflict', () => {
  const summon = SUMMON_CATALOG.summons.find((entry) => entry.mainTraits[0]?.levels.length)
  assert.ok(summon, 'expected a cataloged summon with a main trait level')
  const maximumMainLevel = Math.max(...summon.mainTraits[0].levels)

  assert.equal(checkSummonAdditionProducibility(summonAddition(summon, {
    mainLevel: maximumMainLevel + 1,
  })).status, 'conflict')
  assert.equal(checkSummonAdditionProducibility(summonAddition(summon, {
    field1460: -1,
  })).status, 'conflict')
})

test('Ver. 2.1.1 equip bonuses span the official pre- and post-adjustment maxima', () => {
  const bonuses = new Map(SUMMON_CATALOG.bonuses.map((bonus) => [Number(bonus.hash) >>> 0, bonus]))
  const revised = [
    [0xa3e537b1, 0x1c02614a, 3000, 4000],
    [0xa074a967, 0xfe898cd5, 30, 40],
    [0xf0f77bc1, 0x60684f1b, 20, 22],
    [0xaf39a3fb, 0x31ae119a, 30, 40],
    [0x33c0d50c, 0x61d46be4, 30, 40],
    [0x54b09a37, 0x6851ebae, 100, 120],
    [0x9245dfa4, 0x36a671ff, 100, 120],
    [0xce70c58a, 0xd59642c4, 100, 120],
    [0x5a1d2c89, 0x9eeadc57, 100, 120],
    [0xf2256e44, 0x2c0785cc, 5000, 6000],
    [0x2ea9ca80, 0x61d16de9, 75, 85],
  ]
  for (const [previousHash, currentHash, previousMax, currentMax] of revised) {
    const previous = bonuses.get(previousHash)
    const current = bonuses.get(currentHash)
    assert.ok(previous && current, `expected bonuses ${previousHash.toString(16)} and ${currentHash.toString(16)}`)
    assert.equal(previous.values.at(-1), previousMax)
    assert.equal(current.values.length, 3)
    assert.equal(current.values[0], previousMax)
    assert.equal(current.values.at(-1), currentMax)
    assert.deepEqual(current.names, previous.names)
    assert.equal(current.percent, previous.percent)
  }
})

test('Ver. 2.1.1 summon types are labeled but not offered as natural-roll definitions', () => {
  const rolled = new Set(SUMMON_CATALOG.summons.map((summon) => Number(summon.hash) >>> 0))
  assert.equal(SUMMON_CATALOG.nameOnlySummons.length, 13)
  for (const summon of SUMMON_CATALOG.nameOnlySummons) {
    assert.equal(rolled.has(Number(summon.hash) >>> 0), false)
    for (const language of ['en', 'ja', 'zh-CN', 'zh-TW']) assert.ok(summon.names[language])
    assert.equal(checkSummonAdditionProducibility({
      typeHash: Number(summon.hash),
      mainTraitHash: 0x50079a1c,
      mainLevel: 15,
      bonusHash: 0x1c02614a,
      bonusLevel: 2,
      field1460: 0,
    }).status, 'review')
  }
})

test('hashes outside uint32 are rejected before catalog lookup', () => {
  const item = INVENTORY_CATALOG.sigils[0]
  assert.ok(item, 'expected a cataloged Sigil')
  assert.equal(checkInventoryAdditionProducibility({
    ...sigilAddition(item),
    hash: Number(item.hash) + 0x1_0000_0000,
  }).status, 'conflict')

  const summon = SUMMON_CATALOG.summons[0]
  assert.ok(summon, 'expected a cataloged summon')
  assert.equal(checkSummonAdditionProducibility({
    ...summonAddition(summon),
    typeHash: Number(summon.hash) + 0x1_0000_0000,
  }).status, 'conflict')
})
