import { resolve } from 'path';
import { INDEX_DIR, STATE_ROOT } from '../paths.js';
import { loadPlayerStateInput, projectPlayerState, writePlayerState } from '../player/playerState.js';

const out = process.argv[2] ? resolve(process.argv[2]) : resolve(INDEX_DIR, 'player');
const state = projectPlayerState(loadPlayerStateInput(STATE_ROOT));
const p = writePlayerState(state, out);
console.log(`Player state: ${state.party.length} characters, ${state.items.length} items, ${state.knownFacts.length} facts, ${state.postedHandouts.length} handouts -> ${p}`);
console.log(`sha256: ${state.contentSha256}`);
