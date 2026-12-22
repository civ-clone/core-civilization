# core-civilization

The civilizations players lead, their leaders, and what each brings: `Civilization`, `Leader`, their `Attribute`s and
`Trait`s, and the city names each uses.

## Leader titles

A `LeaderTitle(leader, government)` rule answers what a leader is called under a government, and the `leaderTitle`
helper asks the rules for the first answer that isn't empty. With no `LeaderTitle` rules, or only empty answers, a
leader has no title.

## Where a leader stands

A leader's attitudes are read as places on scales, each from -1 to 1: `AggressionScale`, `DevelopmentScale` and
`MilitarismScale` (`LeaderScale.ts`), or one a package adds. `leaderPlace(LeaderType, AggressionScale)` adds up the places of
the leader's traits, and is 0 for a leader with none on that scale. It can fall anywhere between, 0.5 say, so a reader
that works in whole steps rounds it.

A package that brings a trait registers where it stands (`TraitPlace`, in the `TraitPlaceRegistry`) beside its class,
and everything that asks then counts it. Ask `leaderPlace`, rather than checking for a trait's class.
