/**
 * pkpass.js - guidance and stub for generating Apple Wallet .pkpass files.
 *
 * For a production-ready implementation, install a library like:
 *   npm install passkit-generator
 *
 * Example (passkit-generator):
 *
 * const passkit = require('passkit-generator')
 * const template = passkit.createPass({
 *   model: './pass_template',
 *   certificates: {
 *     wwdr: fs.readFileSync('wwdr.pem'),
 *     signerCert: fs.readFileSync('cert.pem'),
 *     signerKey: fs.readFileSync('key.pem'),
 *     signerKeyPassphrase: ''
 *   }
 * })
 *
 * // fill fields:
 * template.setField('primary', 'Wedding Invitation')
 * template.stream().pipe(response)
 *
 * NOTE: This repo provides a stub that returns a simple file so you can test the flow.
 */
module.exports = { info: 'See README for pkpass instructions' }
