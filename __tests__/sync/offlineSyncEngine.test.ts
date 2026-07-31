import { offlineSyncEngine } from '../../src/sync/offlineSyncEngine';

describe('OfflineSyncEngine', () => {
  it('updates online status correctly', () => {
    offlineSyncEngine.setOnlineStatus(false);
    expect(offlineSyncEngine.getOnlineStatus()).toBe(false);

    offlineSyncEngine.setOnlineStatus(true);
    expect(offlineSyncEngine.getOnlineStatus()).toBe(true);
  });
});
