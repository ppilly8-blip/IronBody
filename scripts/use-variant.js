#!/usr/bin/env node
/*
 * Switches this copy of the project over to the "IronBody Gym" variant, so the normal build
 * (scripts/prepare-android.js, then gradlew assembleDebug) produces the gym app instead:
 *
 *   www/                   <- www-gym/                 (the gym web app: pages, fonts, icons)
 *   android-overlay/       <- android-overlay-gym/     (amber barbell icon + launch screen)
 *   capacitor.config.json  -> appId app.ironbody.workout.gym, appName "IronBody Gym"
 *
 * The gym app has its own name and its own package id, so it installs NEXT TO the normal
 * IronBody app and keeps its own saved data. Both apps are signed with the same fixed key.
 *
 * This only changes files in the working folder. The automatic build runs it on a fresh copy
 * of the repository, so the normal app is never touched. Do not commit the changed files.
 *
 *   usage:  node scripts/use-variant.js gym
 */
'use strict';

const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const log = (msg) => console.log('[use-variant] ' + msg);
const fail = (msg) => {
  console.error('[use-variant] ERROR: ' + msg);
  process.exit(1);
};

const VARIANTS = {
  gym: {
    www: 'www-gym',
    overlay: 'android-overlay-gym',
    appId: 'app.ironbody.workout.gym',
    appName: 'IronBody Gym',
  },
};

const name = process.argv[2];
const v = VARIANTS[name];
if (!v) fail('usage: node scripts/use-variant.js <' + Object.keys(VARIANTS).join('|') + '>');

function copyDir(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const from = path.join(src, entry.name);
    const to = path.join(dst, entry.name);
    if (entry.isDirectory()) copyDir(from, to);
    else fs.copyFileSync(from, to);
  }
}

// ---- checks ----------------------------------------------------------------------------------
if (!fs.existsSync(path.join(root, v.www, 'index.html'))) fail(v.www + '/index.html is missing.');
if (!fs.existsSync(path.join(root, v.overlay, 'app'))) fail(v.overlay + '/app is missing.');
// An android/ folder that was made for the normal app would keep the normal package id.
if (fs.existsSync(path.join(root, 'android'))) {
  fail('an android/ folder already exists. Delete it first (it is rebuilt automatically), then run this again.');
}

// ---- 1. web app ---------------------------------------------------------------------------------
fs.rmSync(path.join(root, 'www'), { recursive: true, force: true });
copyDir(path.join(root, v.www), path.join(root, 'www'));
log('www/ now holds ' + v.www + '/');

// ---- 2. icon + launch screen ---------------------------------------------------------------------
fs.rmSync(path.join(root, 'android-overlay'), { recursive: true, force: true });
copyDir(path.join(root, v.overlay), path.join(root, 'android-overlay'));
log('android-overlay/ now holds ' + v.overlay + '/');

// ---- 3. app id + name --------------------------------------------------------------------------------
const cfgFile = path.join(root, 'capacitor.config.json');
const cfg = JSON.parse(fs.readFileSync(cfgFile, 'utf8'));
cfg.appId = v.appId;
cfg.appName = v.appName;
fs.writeFileSync(cfgFile, JSON.stringify(cfg, null, 2) + '\n');
log('capacitor.config.json: ' + v.appId + ' / "' + v.appName + '"');

log('done. Next: node scripts/prepare-android.js');
