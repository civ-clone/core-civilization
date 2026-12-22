import {
  EntityRegistry,
  IEntityRegistry,
} from '@civ-clone/core-registry/EntityRegistry';
import LeaderScale from './LeaderScale';
import Trait from './Trait';
import TraitPlace from './TraitPlace';

export interface ITraitPlaceRegistry extends IEntityRegistry<TraitPlace> {
  placeOf(trait: Trait, ScaleType: typeof LeaderScale): number;
}

/**
 * Where each kind of trait stands on each scale. A package that brings a trait registers its places as it's imported,
 *  beside the trait's class, so wherever the trait is, they are. These are about the classes, not a game: nothing here
 *  is saved.
 */
export class TraitPlaceRegistry
  extends EntityRegistry<TraitPlace>
  implements ITraitPlaceRegistry
{
  constructor() {
    super(TraitPlace);
  }

  /**
   * Where `trait` stands on `ScaleType`: the place registered for its class or, failing that, for the nearest class it
   *  extends, and 0 if none is. Of two for one class, the last registered counts: that moves the trait in every
   *  game that asks this registry.
   */
  placeOf(trait: Trait, ScaleType: typeof LeaderScale): number {
    const places = this.filter(
      (place: TraitPlace): boolean =>
        place.scale() === ScaleType && trait instanceof place.traitType()
    );

    return (
      places
        .reduce(
          (nearest: TraitPlace | null, place: TraitPlace): TraitPlace =>
            nearest === null ||
            place.traitType() === nearest.traitType() ||
            place.traitType().prototype instanceof nearest.traitType()
              ? place
              : nearest,
          null
        )
        ?.value() ?? 0
    );
  }
}

export const instance: TraitPlaceRegistry = new TraitPlaceRegistry();

export default TraitPlaceRegistry;
