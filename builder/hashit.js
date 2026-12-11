import { createReadStream, createWriteStream } from 'node:fs'
import { open, mkdir, writeFile, readFile } from 'fs/promises'
import { createHash } from 'node:crypto'
import { Writable, Readable } from 'node:stream'
import fs from 'node:fs'
import { join } from 'path'
import { CACHE_PATH } from './constants.js'

class CacheStream extends Writable {
  constructor(resolver) {
    super()
    this.resolver = resolver
  }
  _write(chunk, encoding, callback) {
    this.resolver(chunk)
