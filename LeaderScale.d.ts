/**
 * Something a leader stands somewhere on, from -1 to 1 with 0 in the middle: how aggressive it is, say. A scale is only
 *  ever named, never made: `leaderPlace(LeaderType, AggressionScale)`. A package with a scale of its own extends this.
 *
 * A leader can stand anywhere between, 0.5 say, so a reader that works in whole steps rounds what it gets.
 */
export declare abstract class LeaderScale {
  protected readonly scale: true;
}
/** From friendly (-1) to aggressive (1). */
export declare abstract class AggressionScale extends LeaderScale {}
/** From perfectionist (-1), improving the cities it has, to expansionist (1), founding more. */
export declare abstract class DevelopmentScale extends LeaderScale {}
/** From civilized (-1) to militaristic (1). */
export declare abstract class MilitarismScale extends LeaderScale {}
export default LeaderScale;
