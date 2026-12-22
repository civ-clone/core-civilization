"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TraitPlace = void 0;
/**
 * Where a leader with a `traitType()` trait stands on `scale()`: `value()`, from -1 to 1. It's apart from the number the
 *  trait itself holds (`Trait` is a `Yield`), which says something else.
 */
class TraitPlace {
    constructor(TraitType, ScaleType, value) {
        if (!(value >= -1 && value <= 1)) {
            throw new RangeError(`${TraitType.name}'s place on ${ScaleType.name} must be from -1 to 1, not ${value}.`);
        }
        this._scale = ScaleType;
        this._traitType = TraitType;
        this._value = value;
    }
    scale() {
        return this._scale;
    }
    traitType() {
        return this._traitType;
    }
    value() {
        return this._value;
    }
}
exports.TraitPlace = TraitPlace;
exports.default = TraitPlace;
//# sourceMappingURL=TraitPlace.js.map