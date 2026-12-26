import {parseVault} from './vault.js';
const enc=new TextEncoder();
const hex=b=>Array.from(new Uint8Array(b),v=>v.toString(16).padStart(2,'0')).join('');
export async function fingerprint(raw){parseVault(raw);return hex(await crypto.subtle.digest('SHA-256',enc.encode(raw)))}
export async function packageVault(raw){const sha256=await fingerprint(raw);const packaged=JSON.stringify({format:'lknzmzd.healthflow.transfer.v1',sha256,encryptedVault:raw},null,2);if(packaged.length>11000000)throw Error('Transfer exceeds 11 MB limit');return packaged}
export async function unpackTransfer(raw){if(typeof raw!=='string'||raw.length>11000000)throw Error('Transfer file too large');const obj=JSON.parse(raw);if(!obj||obj.format!=='lknzmzd.healthflow.transfer.v1'||typeof obj.sha256!=='string'||!/^[a-f0-9]{64}$/.test(obj.sha256)||typeof obj.encryptedVault!=='string')throw Error('Invalid transfer format');if(await fingerprint(obj.encryptedVault)!==obj.sha256)throw Error('Transfer checksum mismatch');return obj.encryptedVault}
