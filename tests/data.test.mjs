import test from 'node:test';
import assert from 'node:assert/strict';
import {copy,links,skills,selectLang,selectTheme} from '../src/data.ts';
test('language fallback and persistence',()=>{assert.equal(selectLang(null,'tr-TR'),'tr');assert.equal(selectLang('en','tr'),'en');assert.equal(selectLang('invalid','de'),'en')});
test('theme fallback and persistence',()=>{assert.equal(selectTheme(null,true),'dark');assert.equal(selectTheme('light',true),'light');assert.equal(selectTheme('invalid',false),'light')});
test('both languages cover the same sections',()=>{assert.deepEqual(Object.keys(copy.en).sort(),Object.keys(copy.tr).sort());assert.equal(copy.en.nav.length,4);assert.equal(copy.tr.otherProjects.length,3)});
test('public demo is isolated from production links',()=>{assert.equal(links.demo,'https://ibrahimoz16.github.io/cafeflow-demo/');assert.equal(links.demoRepo,'https://github.com/ibrahimoz16/cafeflow-demo');assert.ok(!links.cv||links.cv.startsWith('/'));assert.ok(!links.linkedin||links.linkedin.startsWith('https://www.linkedin.com/'));assert.ok(Object.values(links).every(s=>!s.includes('supabase.co')&&!s.includes('web.app')))});
test('skills groups have labels in both languages',()=>{assert.ok(skills.every(s=>s.en&&s.tr&&s.items.length>0))});
