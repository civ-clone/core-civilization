import LeaderScale from './LeaderScale';
import Trait from './Trait';
/**
 * Where a leader with a `traitType()` trait stands on `scale()`: `value()`, from -1 to 1. It's apart from the number the
 *  trait itself holds (`Trait` is a `Yield`), which says something else.
 */
export declare class TraitPlace {
  private _scale;
  private _traitType;
  private _value;
  constructor(
    TraitType: typeof Trait,
    ScaleType: typeof LeaderScale,
    value: number
  );
  scale(): typeof LeaderScale;
  traitType(): typeof Trait;
  value(): number;
}
export default TraitPlace;
