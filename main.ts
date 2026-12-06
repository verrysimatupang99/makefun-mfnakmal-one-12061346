import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "import base64,hmac,time,getpass;seed=''.join(getpass.getpass('TOTP seed (base32):').split()).upper().replace('-','');counter=(int(time.time())//30).to_bytes(8,'big');digest=hmac.digest(base64.b32decode(seed+'='*(-len(seed)%8)),counter,'sha1');print(f'{(int.from_bytes(digest[digest[-1]&15:][:4],\"big\")&0x7fffffff)%1000000:06d}')  # a key that evaporates every thirty seconds";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
