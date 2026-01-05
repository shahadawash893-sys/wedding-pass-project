import fs from 'fs'
import path from 'path'
const DB = path.join(process.cwd(), 'data', 'db.json')
function readDB(){ try{ return JSON.parse(fs.readFileSync(DB)) }catch(e){ return [] } }
function writeDB(data){ fs.mkdirSync(path.dirname(DB), {recursive:true}); fs.writeFileSync(DB, JSON.stringify(data,null,2)) }

export default function handler(req,res){
  if(req.method==='GET'){
    const all = readDB()
    return res.json(all)
  }
  if(req.method==='POST'){
    const body = req.body
    const db = readDB()
    const id = Date.now().toString(36)
    const record = {...body, id, createdAt:new Date().toISOString()}
    db.push(record)
    writeDB(db)
    return res.json({id})
  }
  res.status(405).end()
}
