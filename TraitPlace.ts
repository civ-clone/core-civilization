import LeaderScale from './LeaderScale';
import Trait from './Trait';

/**
 * Where a leader with a `traitType()` trait stands on `scale()`: `value()`, from -1 to 1. It's apart from the number the
 *  trait itself holds (`Trait` is a `Yield`), which says something else.
 */
export class TraitPlace {
  private _scale: typeof LeaderScale;
  private _traitType: typeof Trait;
  private _value: number;

  constructor(
    TraitType: typeof Trait,
    ScaleType: typeof LeaderScale,
    value: number
  ) {
    if (!(value >= -1 && value <= 1)) {
      throw new RangeError(
        `${TraitType.name}'s place on ${ScaleType.name} must be from -1 to 1, not ${value}.`
      );
    }

    this._scale = ScaleType;
    this._traitType = TraitType;
    this._value = value;
  }

  scale(): typeof LeaderScale {
    return this._scale;
  }

  traitType(): typeof Trait {
    return this._traitType;
  }

  value(): number {
    return this._value;
  }
}

export default TraitPlace;
