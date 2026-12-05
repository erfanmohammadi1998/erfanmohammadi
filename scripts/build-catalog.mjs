import fs from 'node:fs'
import { summaries } from '../.tools/catalog/catalog-source.js'
const file='src/data/project-summaries.json'
const content=JSON.stringify(summaries)+'\n'
if (!fs.existsSync(file) || fs.readFileSync(file,'utf8') !== content) fs.writeFileSync(file,content)
console.log('Generated localized project summaries; full case studies stay in route chunks.')
