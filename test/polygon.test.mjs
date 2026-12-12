import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import vm from 'node:vm';import S from '../lib.js';
const a=S.analyse, square='0,0\n4,0\n4,3\n0,3';
test('rectangle twice-area, orientation, reversal',()=>{const r=a(square);assert.equal(r.doubled,24);assert.equal(r.area,12);assert.equal(r.ccw,true);assert.equal(a(square.split('\n').reverse().join('\n')).doubled,-24);});
test('half units and Arabic digits',()=>assert.equal(a('٠،٠\n١،٠\n٠،١').area,.5));
test('concavity and collinear extra vertices are allowed',()=>{assert.equal(a('0,0\n2,0\n4,0\n4,4\n2,2\n0,4').area,12);});
test('crossing, touching and backtracking are refused',()=>{for(const x of ['0,0\n3,3\n3,0\n0,3','0,0\n4,0\n4,3\n2,0\n0,3','0,0\n4,0\n2,0\n2,2\n0,2','0,0\n1,0\n2,0'])assert.throws(()=>a(x),/ضلعين/);});
test('length, format, duplicate refusals',()=>{assert.throws(()=>a('0,0\n4,0'),/20/);assert.throws(()=>a('0,0\n4.1,0\n0,3'),/السطر 2/);assert.throws(()=>a(square+'\n0,0'),/تكرّر/);});
test('plain browser and HTML wiring',()=>{const c={};c.self=c;vm.runInNewContext(readFileSync(new URL('../lib.js',import.meta.url),'utf8'),c);assert.equal(c.Shoelace.analyse(square).area,12);const h=readFileSync(new URL('../index.html',import.meta.url),'utf8');assert.match(h,/src="lib\.js\?v=1"/);assert.match(h,/Shoelace\.analyse/);const ids=[...h.matchAll(/\sid="([^"]+)"/g)].map(x=>x[1]);assert.equal(ids.length,new Set(ids).size);});
