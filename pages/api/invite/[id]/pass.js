import fs from 'fs'
import path from 'path'
// This endpoint returns a SAMPLE unsigned pkpass file for testing.
// To produce real signed .pkpass you must configure Apple certs and use passkit-generator or node-pkpass.
export default function handler(req,res){
  const {id} = req.query
  const content = 'SAMPLE PKPASS FOR INVITE ' + id
  const buf = Buffer.from(content, 'utf8')
  res.setHeader('Content-Type', 'application/vnd.apple.pkpass')
  res.setHeader('Content-Disposition', 'attachment; filename=invite_'+id+'.pkpass')
  res.send(buf)
}
