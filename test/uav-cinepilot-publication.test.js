'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'papers-data.js'), 'utf8');
const sandbox = {};
vm.runInNewContext(`${source}\nthis.records = papers;`, sandbox, { timeout: 1000 });
const title = 'UAV-CinePilot: Can Embodied Foundation Models Master Autonomous Aerial Cinematography?';
const entry = sandbox.records.find(function (paper) { return paper.title === title; });

test('appends one UAV-CinePilot entry without replacing the existing work', function () {
    assert.equal(sandbox.records.filter(function (paper) { return paper.title === title; }).length, 1);
    assert.ok(sandbox.records.some(function (paper) {
        return paper.title === 'Make π0.5 Learn to Call Astra for Reliable Robot Manipulation';
    }));
    assert.ok(sandbox.records.findIndex(function (paper) { return paper.title === title; }) >
        sandbox.records.findIndex(function (paper) {
            return paper.title === 'UAVs Meet Embodied Intelligence: Bridging Human Intents and Flying Dynamics Via Harnessing Physical-Digital AI Agents';
        }));
});

test('keeps the approved author order without correspondence or contribution marks', function () {
    assert.equal(entry.authors, 'Xiangdong Li, <a href="group.html#jianli-sun">Jianli Sun</a>, Sibing Wei, <a href="group.html#siyao-liu">Siyao Liu</a>, Changtao Miao, Jian Di, Deyi Ji, <a href="group.html#yonglin-tian">Yonglin Tian</a>');
    const group = fs.readFileSync(path.join(root, 'pages/group.html'), 'utf8');
    for (const id of ['jianli-sun', 'siyao-liu', 'yonglin-tian']) {
        assert.ok(group.includes(`id="${id}"`));
    }
});

test('leaves publication status and external links unassigned while providing a local project page', function () {
    assert.equal(entry.venue, '');
    assert.equal(entry.date, 'Nov. 2026');
    for (const field of ['url', 'projectUrl', 'githubUrl']) assert.equal(entry[field], '');
    assert.equal(entry.projectPath, 'projects/uav-cinepilot/index.html');
    assert.ok(fs.statSync(path.join(root, entry.projectPath)).isFile());
    assert.deepEqual(Array.from(entry.tags), ['Low-altitude Maneuvering']);
});

test('provides local cover and browser-compatible showcase assets', function () {
    assert.equal(entry.mediaFitMode, 'contain');
    for (const field of ['img', 'video']) {
        const asset = path.resolve(root, entry[field]);
        assert.ok(asset.startsWith(`${root}${path.sep}`));
        assert.ok(fs.statSync(asset).size > 0);
    }
    assert.equal(path.extname(entry.img), '.png');
    assert.equal(path.extname(entry.video), '.mp4');
    assert.ok(fs.statSync(path.join(root, entry.video)).size < 50 * 1024 * 1024);
});

test('refreshes the data URL without changing the shared rendering entry points', function () {
    const homepage = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
    assert.ok(homepage.includes('papers-data.js?v=20261125-uav-cinepilot-project'));
    assert.ok(homepage.includes('js/homepage.js?v=20261125-cinepilot-project'));
    assert.ok(fs.readFileSync(path.join(root, 'pages/publication.html'), 'utf8').includes('../papers-data.js'));
});

test('keeps the independent demonstration and test videos separate', function () {
    const manifest = JSON.parse(fs.readFileSync(path.join(root, 'projects/uav-cinepilot/media.json'), 'utf8'));
    assert.equal(manifest.videos.length, 8);
    assert.equal(manifest.videos.filter(function (video) { return video.kind === 'expert'; }).length, 5);
    assert.equal(manifest.videos.filter(function (video) { return video.kind === 'model'; }).length, 3);
    assert.equal(new Set(manifest.videos.map(function (video) { return video.video; })).size, 8);
    for (const video of manifest.videos) {
        assert.deepEqual(Object.keys(video).sort(), ['duration_s', 'id', 'kind', 'poster', 'video']);
        assert.ok(video.duration_s > 0);
        assert.ok(fs.statSync(path.join(root, video.video)).size > 0);
        assert.ok(fs.statSync(path.join(root, video.poster)).size > 0);
    }
    assert.ok(manifest.videos.some(function (video) { return video.video === entry.video; }));
});

test('keeps internal provenance and submission details out of the public project files', function () {
    const files = [
        'projects/uav-cinepilot/index.html',
        'projects/uav-cinepilot/style.css',
        'projects/uav-cinepilot/project.js',
        'projects/uav-cinepilot/media.json',
        'docs/uav-cinepilot-showcase.md'
    ];
    const privateDetails = /(?:\/home\/|\/media\/|\/mnt\/|openreview|cvpr|overleaf|source_filename|source_sha256|case_id|best\d{4,}|_p\d+_r\d+|career\/|\.safetensors|(?:ssh|git)@)/i;
    for (const file of files) {
        assert.doesNotMatch(fs.readFileSync(path.join(root, file), 'utf8'), privateDetails, file);
    }
});
