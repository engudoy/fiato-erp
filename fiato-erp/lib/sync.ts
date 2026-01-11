
import Gun from 'gun';

// Public relay peers for distributed synchronization
const gun = Gun([
  'https://gun-manhattan.herokuapp.com/gun',
  'https://relay.peer.ooo/gun'
]);

// Unique global key for the FIATO database
const APP_KEY = 'fiato_erp_master_v1';
export const teamData = gun.get(APP_KEY);

export default gun;
