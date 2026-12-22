/**
 * Something a leader stands somewhere on, from -1 to 1 with 0 in the middle: how aggressive it is, say. A scale is only
 *  ever named, never made: `leaderPlace(LeaderType, AggressionScale)`. A package with a scale of its own extends this.
 *
 * A leader can stand anywhere between, 0.5 say, so a reader that works in whole steps rounds what it gets.
 */
export abstract class LeaderScale {
  // Keeps other classes from passing for a scale. The scales themselves are told apart by class, as they're looked up.
  protected readonly scale!: true;
}

/** From friendly (-1) to aggressive (1). */
export abstract class AggressionScale extends LeaderScale {}

/** From perfectionist (-1), improving the cities it has, to expansionist (1), founding more. */
export abstract class DevelopmentScale extends LeaderScale {}

/** From civilized (-1) to militaristic (1). */
export abstract class MilitarismScale extends LeaderScale {}

export default LeaderScale;
