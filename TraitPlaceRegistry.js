"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.instance = exports.TraitPlaceRegistry = void 0;
const EntityRegistry_1 = require("@civ-clone/core-registry/EntityRegistry");
const TraitPlace_1 = require("./TraitPlace");
/**
 * Where each kind of trait stands on each scale. A package that brings a trait registers its places as it's imported,
 *  beside the trait's class, so wherever the trait is, they are. These are about the classes, not a game: nothing here
 *  is saved.
 */
class TraitPlaceRegistry extends EntityRegistry_1.EntityRegistry {
    constructor() {
        super(TraitPlace_1.default);
    }
    /**
     * Where `trait` stands on `ScaleType`: the place registered for its class or, failing that, for the nearest class it
     *  extends, and 0 if none is. Of two for one class, the last registered counts: that moves the trait in every
     *  game that asks this registry.
     */
    placeOf(trait, ScaleType) {
        var _a, _b;
        const places = this.filter((place) => place.scale() === ScaleType && trait instanceof place.traitType());
        return ((_b = (_a = places
            .reduce((nearest, place) => nearest === null ||
            place.traitType() === nearest.traitType() ||
            place.traitType().prototype instanceof nearest.traitType()
            ? place
            : nearest, null)) === null || _a === void 0 ? void 0 : _a.value()) !== null && _b !== void 0 ? _b : 0);
    }
}
exports.TraitPlaceRegistry = TraitPlaceRegistry;
exports.instance = new TraitPlaceRegistry();
exports.default = TraitPlaceRegistry;
//# sourceMappingURL=TraitPlaceRegistry.js.map