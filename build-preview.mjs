#!/usr/bin/env node
/** Inlines style.css into index.html -> preview.html (artifact previews need one file). */
import { readFileSync, writeFileSync } from 'node:fs'
const css = readFileSync('style.css', 'utf8')
const html = readFileSync('index.html', 'utf8')
const body = html.slice(html.indexOf('<body>') + 6, html.indexOf('</body>')).trim()
writeFileSync('preview.html', `<title>candiedbrain</title>\n<style>\n${css}</style>\n${body}\n`)
console.log('preview.html written')
