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
export declare class TraitPlaceRegistry
  extends EntityRegistry<TraitPlace>
  implements ITraitPlaceRegistry
{
  constructor();
  /**
   * Where `trait` stands on `ScaleType`: the place registered for its class or, failing that, for the nearest class it
   *  extends, and 0 if none is. Of two for one class, the last registered counts: that moves the trait in every
   *  game that asks this registry.
   */
  placeOf(trait: Trait, ScaleType: typeof LeaderScale): number;
}
export declare const instance: TraitPlaceRegistry;
export default TraitPlaceRegistry;
