import fs from 'fs'
import path from 'path'
const DB = path.join(process.cwd(), 'data', 'db.json')
function readDB(){ try{ return JSON.parse(fs.readFileSync(DB)) }catch(e){ return [] } }
export default function handler(req,res){
  const {id} = req.query
  const db = readDB()
  const rec = db.find(r=>r.id===id)
  if(!rec) return res.status(404).json({error:'not found'})
  res.json(rec)
}
