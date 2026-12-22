"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MilitarismScale = exports.DevelopmentScale = exports.AggressionScale = exports.LeaderScale = void 0;
/**
 * Something a leader stands somewhere on, from -1 to 1 with 0 in the middle: how aggressive it is, say. A scale is only
 *  ever named, never made: `leaderPlace(LeaderType, AggressionScale)`. A package with a scale of its own extends this.
 *
 * A leader can stand anywhere between, 0.5 say, so a reader that works in whole steps rounds what it gets.
 */
class LeaderScale {
}
exports.LeaderScale = LeaderScale;
/** From friendly (-1) to aggressive (1). */
class AggressionScale extends LeaderScale {
}
exports.AggressionScale = AggressionScale;
/** From perfectionist (-1), improving the cities it has, to expansionist (1), founding more. */
class DevelopmentScale extends LeaderScale {
}
exports.DevelopmentScale = DevelopmentScale;
/** From civilized (-1) to militaristic (1). */
class MilitarismScale extends LeaderScale {
}
exports.MilitarismScale = MilitarismScale;
exports.default = LeaderScale;
//# sourceMappingURL=LeaderScale.js.map