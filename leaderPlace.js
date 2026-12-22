"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.leaderPlace = void 0;
const TraitPlaceRegistry_1 = require("./TraitPlaceRegistry");
const TraitRegistry_1 = require("./TraitRegistry");
/**
 * Where `LeaderType` stands on `ScaleType`: the places of its traits (`TraitPlace`) added together, kept within -1 to 1,
 *  so 0 for a leader with no trait on that scale, and for no leader (`null`).
 *
 * The traits are read from `traitRegistry` when it's asked, not from a leader, which keeps those registered when it was
 *  made. Ask this rather than checking for a trait's class: a trait from another package then counts too.
 */
const leaderPlace = (LeaderType, ScaleType, traitRegistry = TraitRegistry_1.instance, traitPlaceRegistry = TraitPlaceRegistry_1.instance) => LeaderType === null
    ? 0
    : Math.max(-1, Math.min(1, traitRegistry
        .getByLeader(LeaderType)
        .reduce((total, trait) => total + traitPlaceRegistry.placeOf(trait, ScaleType), 0)));
exports.leaderPlace = leaderPlace;
exports.default = exports.leaderPlace;
//# sourceMappingURL=leaderPlace.js.map