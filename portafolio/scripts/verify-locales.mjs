import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import ts from 'typescript';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const source=fs.readFileSync(path.join(root,'src/i18n.ts'),'utf8').split('@Injectable')[0].replace(/^import .*$/mg,'');
const compiled=ts.transpileModule(source,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ES2022}}).outputText;
const policy=await import('data:text/javascript;base64,'+Buffer.from(compiled).toString('base64'));
assert.deepEqual(policy.languages.map(x=>x.code),['es','en','pt','ar','uk','ru']);
for(const [input,expected] of [[['es-ES'],'es'],[['en-GB'],'en'],[['pt_PT'],'pt'],[['ar-EG'],'ar'],[['uk-UA'],'uk'],[['ru-RU'],'ru'],[['fr-FR','en-US'],'en'],[['de-DE'],'es'],[[],'es']])assert.equal(policy.detectLanguage(input),expected);
const master=JSON.parse(fs.readFileSync(path.join(root,'public/i18n/es.json'),'utf8'));
const keys=Object.keys(master).sort();
for(const {code} of policy.languages){const dictionary=JSON.parse(fs.readFileSync(path.join(root,'public/i18n',code+'.json'),'utf8'));assert.deepEqual(Object.keys(dictionary).sort(),keys);for(const key of keys)assert.ok(typeof dictionary[key]==='string'&&dictionary[key].trim(),code+': '+key);}
for(const name of ['main.ts','pdf-viewer.ts','i18n.ts']){const code=fs.readFileSync(path.join(root,'src',name),'utf8');for(const [,key] of code.matchAll(/\bt\('([^']+)'\)/g))assert.ok(Object.hasOwn(master,key),'Missing translation key: '+key);}
const backend=JSON.parse(fs.readFileSync(path.join(root,'api/assistant-locales.json'),'utf8'));
const greeting=keys.find(key=>key.startsWith('Hola, soy Donato, el asistente de IA del portafolio'));
for(const {code,locale} of policy.languages){const dict=JSON.parse(fs.readFileSync(path.join(root,'public/i18n',code+'.json'),'utf8'));assert.equal(backend[locale].greeting,dict[greeting]);}
console.log(JSON.stringify({languages:policy.languages.map(x=>x.code),dictionaryKeys:keys.length,detectionCases:9,uiKeysComplete:true,backendGreetingsMatch:true}));
