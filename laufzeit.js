// Kleine Java-Laufzeit und OpenGL-ES-Schicht fuer den uebersetzten Spielcode (spiel.js).
'use strict';
class ArrayList { constructor() { this.a = []; } size() { return this.a.length; } get(i) { return this.a[i]; } add(x) { this.a.push(x); return true; } remove(i) { return this.a.splice(i, 1)[0]; } clear() { this.a.length = 0; } addAll(o) { for (const x of o.a) this.a.push(x); return true; } isEmpty() { return this.a.length === 0; } }
class HashMap { constructor() { this.m = new Map(); } get(k) { const v = this.m.get(k); return v === undefined ? null : v; } put(k, v) { this.m.set(k, v); return null; } clear() { this.m.clear(); } }
/** Exakt derselbe Zufallsgenerator wie java.util.Random, damit die Reviere gleich aussehen. */
class Random {
  constructor(s) { if (s === undefined) s = Math.floor(Math.random() * 2147483647); this.lo = ((s & 0xFFFFFF) ^ 0xECE66D) >>> 0; this.hi = (((s >> 24) & 0xFFFFFF) ^ 0x5DE) >>> 0; }
  next(b) { const l = this.lo * 0xECE66D + 0xB, c = Math.floor(l / 16777216); this.hi = (this.hi * 0xECE66D + this.lo * 0x5DE + c) % 16777216; this.lo = l % 16777216; return Math.floor((this.hi * 16777216 + this.lo) / Math.pow(2, 48 - b)) | 0; }
  nextFloat() { return this.next(24) / 16777216; } nextBoolean() { return this.next(1) !== 0; }
  nextInt(n) { if ((n & -n) === n) return Math.floor(n * this.next(31) / 2147483648); let b, v; do { b = this.next(31); v = b % n; } while (b - v + (n - 1) > 2147483647); return v; }
}
class StringBuilder { constructor(s) { this.s = s || ''; } append(x) { this.s += x; return this; } toString() { return this.s; } }
class RuntimeException extends Error {}
class $Buf {
  constructor(n) { this.b = new ArrayBuffer(n); this.d = new DataView(this.b); this.u = new Uint8Array(this.b); this.p = 0; this.w = 1; }
  order() { return this; } capacity() { return this.b.byteLength; } position(p) { if (p === undefined) return this.p; this.p = p; return this; }
  put(x) { if (typeof x === 'number') this.u[this.p++] = x; else { this.u.set(new Uint8Array(x.buffer, x.byteOffset, x.byteLength), this.p); this.p += x.byteLength; } return this; }
  putFloat(x) { this.d.setFloat32(this.p, x, true); this.p += 4; return this; } get(i) { return this.d.getInt8(i); }
  getInt() { const v = this.d.getInt32(this.p, true); this.p += 4; return v; } getFloat(i) { if (i !== undefined) return this.d.getFloat32(i, true); const v = this.d.getFloat32(this.p, true); this.p += 4; return v; }
  asFloatBuffer() { return new $TBuf(new Float32Array(this.b)); } asShortBuffer() { return new $TBuf(new Int16Array(this.b)); }
}
class $TBuf { constructor(t) { this.t = t; this.b = t.buffer; this.w = t.BYTES_PER_ELEMENT; this.p = 0; } position(p) { if (p === undefined) return this.p; this.p = p; return this; } capacity() { return this.t.length; } get(i) { return this.t[i]; } put(x) { if (typeof x === 'number') this.t[this.p++] = x; else { this.t.set(x, this.p); this.p += x.length; } return this; } }
const ByteBuffer = { allocateDirect: n => new $Buf(n) }, ByteOrder = { LITTLE_ENDIAN: 0, nativeOrder: () => 0 }, Locale = { GERMAN: 0 }, Calendar = { getInstance: () => ({ get: () => new Date().getMonth() }) };
const Arrays = { fill: (a, v) => a.fill(v) }, java = { util: { Calendar, Arrays, Random } };
const $utf8 = b => new TextDecoder().decode(b), $split = (s, r) => { const a = s.split(r); while (a.length > 1 && a[a.length - 1] === '') a.pop(); return a; };
const $parseInt = s => { const n = parseInt(s, 10); if (isNaN(n)) throw new RuntimeException('Zahl: ' + s); return n; }, $parseFloat = s => { const n = parseFloat(s); if (isNaN(n)) throw new RuntimeException('Zahl: ' + s); return n; }, $valueOf = x => x, $bitCount = n => { let c = 0; while (n) { n &= n - 1; c++; } return c; };
const $format = (loc, f, a) => { let i = 0; return f.replace(/%(0?)(\d*)(?:\.(\d+))?([df])/g, (m, z, w, p, t) => { let s = t === 'd' ? '' + a[i++] : a[i++].toFixed(p === undefined ? 6 : +p).replace('.', ','); return s.padStart(+w || 0, z ? '0' : ' '); }); };

/** Bildet die in Java benutzten GLES30-Aufrufe auf WebGL 2 ab. Java kennt nur Zahlen als Namen, darum die Tabellen. */
const GL = {
  init(gl) { this.gl = gl; this.o = [null]; this.l = [null]; }, n(x) { this.o.push(x); return this.o.length - 1; }, gen(n, a, o, f) { for (let i = 0; i < n; i++) a[o + i] = this.n(f()); }, v(b) { return new Uint8Array(b.b, b.p * b.w); },
  glGenBuffers(n, a, o) { this.gen(n, a, o, () => this.gl.createBuffer()); }, glGenTextures(n, a, o) { this.gen(n, a, o, () => this.gl.createTexture()); }, glGenFramebuffers(n, a, o) { this.gen(n, a, o, () => this.gl.createFramebuffer()); },
  glDeleteBuffers(n, a, o) { for (let i = 0; i < n; i++) { this.gl.deleteBuffer(this.o[a[o + i]]); this.o[a[o + i]] = null; } },
  glBindBuffer(t, b) { this.gl.bindBuffer(t, this.o[b]); }, glBindTexture(t, b) { this.gl.bindTexture(t, this.o[b]); }, glBindFramebuffer(t, b) { this.gl.bindFramebuffer(t, this.o[b]); }, glFramebufferTexture2D(t, a, k, x, l) { this.gl.framebufferTexture2D(t, a, k, this.o[x], l); },
  glBufferData(t, s, b, u) { this.gl.bufferData(t, new Uint8Array(b.b, b.p * b.w, s), u); }, glTexImage2D(t, l, i, w, h, b, f, y, p) { this.gl.texImage2D(t, l, i, w, h, b, f, y, p === null ? null : y === 5121 ? this.v(p) : null); },
  glCreateProgram() { return this.n(this.gl.createProgram()); }, glCreateShader(t) { return this.n(this.gl.createShader(t)); }, glShaderSource(s, x) { this.gl.shaderSource(this.o[s], x); }, glCompileShader(s) { this.gl.compileShader(this.o[s]); }, glAttachShader(p, s) { this.gl.attachShader(this.o[p], this.o[s]); }, glLinkProgram(p) { this.gl.linkProgram(this.o[p]); }, glDeleteShader(s) { this.gl.deleteShader(this.o[s]); },
  glGetProgramiv(p, k, a, o) { a[o] = this.gl.getProgramParameter(this.o[p], k) ? 1 : 0; }, glGetShaderiv(p, k, a, o) { a[o] = this.gl.getShaderParameter(this.o[p], k) ? 1 : 0; }, glGetProgramInfoLog(p) { return this.gl.getProgramInfoLog(this.o[p]); }, glGetShaderInfoLog(p) { return this.gl.getShaderInfoLog(this.o[p]); },
  glGetUniformLocation(p, n) { const l = this.gl.getUniformLocation(this.o[p], n); if (!l) return 0; this.l.push(l); return this.l.length - 1; }, glUseProgram(p) { this.gl.useProgram(this.o[p]); },
  glUniform1f(l, a) { this.gl.uniform1f(this.l[l], a); }, glUniform2f(l, a, b) { this.gl.uniform2f(this.l[l], a, b); }, glUniform3f(l, a, b, c) { this.gl.uniform3f(this.l[l], a, b, c); }, glUniform4f(l, a, b, c, d) { this.gl.uniform4f(this.l[l], a, b, c, d); }, glUniform1i(l, a) { this.gl.uniform1i(this.l[l], a); }, glUniformMatrix4fv(l, n, t, a) { this.gl.uniformMatrix4fv(this.l[l], t, a); }, glUniform4fv(l, n, a) { this.gl.uniform4fv(this.l[l], a); },
  glVertexAttribPointer(i, s, t, n, st, o) { this.gl.vertexAttribPointer(i, s, t, n, st, o); }, glDrawElementsInstanced(m, c, t, o, n) { this.gl.drawElementsInstanced(m, c, t, o, n); }, glDrawBuffers(n, a) { this.gl.drawBuffers(Array.from(a)); }
};
for (const f of 'activeTexture blendFunc blendFuncSeparate checkFramebufferStatus clear clearColor colorMask cullFace depthFunc depthMask disable disableVertexAttribArray drawArrays drawElements enable enableVertexAttribArray frontFace generateMipmap polygonOffset stencilFunc stencilMask stencilOp texParameteri vertexAttrib4f vertexAttribDivisor viewport'.split(' ')) GL['gl' + f[0].toUpperCase() + f.slice(1)] = function (...a) { return this.gl[f](...a); };
