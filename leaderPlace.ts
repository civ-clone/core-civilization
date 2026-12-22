import {
  TraitPlaceRegistry,
  instance as traitPlaceRegistryInstance,
} from './TraitPlaceRegistry';
import {
  TraitRegistry,
  instance as traitRegistryInstance,
} from './TraitRegistry';
import Leader from './Leader';
import LeaderScale from './LeaderScale';
import Trait from './Trait';

/**
 * Where `LeaderType` stands on `ScaleType`: the places of its traits (`TraitPlace`) added together, kept within -1 to 1,
 *  so 0 for a leader with no trait on that scale, and for no leader (`null`).
 *
 * The traits are read from `traitRegistry` when it's asked, not from a leader, which keeps those registered when it was
 *  made. Ask this rather than checking for a trait's class: a trait from another package then counts too.
 */
export const leaderPlace = (
  LeaderType: typeof Leader | null,
  ScaleType: typeof LeaderScale,
  traitRegistry: TraitRegistry = traitRegistryInstance,
  traitPlaceRegistry: TraitPlaceRegistry = traitPlaceRegistryInstance
): number =>
  LeaderType === null
    ? 0
    : Math.max(
        -1,
        Math.min(
          1,
          traitRegistry
            .getByLeader(LeaderType)
            .reduce(
              (total: number, trait: Trait): number =>
                total + traitPlaceRegistry.placeOf(trait, ScaleType),
              0
            )
        )
      );

export default leaderPlace;
