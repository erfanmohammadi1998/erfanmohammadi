import { useRef, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import { experienceCopy } from '../i18n/experience'
import { editorial } from '../i18n/editorial'
const messages={
  en:{title:'Build a small system',hint:'Drag on the canvas to create a block. Move its title, resize its corner, and edit its label.',local:'A local architecture sketch. No model or service is executed.',undo:'Undo',reset:'Reset',save:'Export design',edit:'Selected block label',resize:'Resize block',help:'Arrow keys move a focused block; Shift + arrows resize it.',pause:'Pause motion',play:'Play motion'},
  fa:{title:'یک سیستم کوچک بساز',hint:'روی بوم بکش تا بلوک ساخته شود. از عنوان جابه‌جایش کن، گوشه‌اش را برای تغییر اندازه بکش و متنش را ویرایش کن.',local:'طرح معماری محلی است؛ هیچ مدل یا سرویسی اجرا نمی‌شود.',undo:'برگشت',reset:'شروع دوباره',save:'خروجی طرح',edit:'متن بلوک انتخاب‌شده',resize:'تغییر اندازه بلوک',help:'کلیدهای جهت، بلوک انتخاب‌شده را جابه‌جا می‌کنند؛ Shift همراه جهت، اندازه را تغییر می‌دهد.',pause:'توقف حرکت',play:'اجرای حرکت'},
  de:{title:'Ein kleines System bauen',hint:'Ziehen Sie auf der Fläche, um einen Block anzulegen. Verschieben Sie den Titel, ändern Sie die Größe an der Ecke und bearbeiten Sie die Beschriftung.',local:'Eine lokale Architekturskizze. Kein Modell oder Dienst wird ausgeführt.',undo:'Rückgängig',reset:'Zurücksetzen',save:'Entwurf exportieren',edit:'Beschriftung des gewählten Blocks',resize:'Blockgröße ändern',help:'Pfeiltasten verschieben den fokussierten Block; Umschalt + Pfeil ändert die Größe.',pause:'Bewegung pausieren',play:'Bewegung starten'},
}
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v))
export default function SystemBuilder(){
  const {lang}=useLanguage(), E=experienceCopy(lang), C=editorial(messages[lang])
  const kinds=[E.data,E.retrieval,E.model,E.product]
  const [nodes,setNodes]=useState([]),[selected,setSelected]=useState(null),[kind,setKind]=useState(0),[past,setPast]=useState([])
  const canvas=useRef(null),gesture=useRef(null),sequence=useRef(0)
  const selectedNode=nodes.find(node=>node.id===selected)
  const snapshot=()=>setPast(history=>[...history.slice(-19),nodes.map(node=>({...node}))])
  const point=event=>{const r=canvas.current.getBoundingClientRect();return {x:clamp((event.clientX-r.left)/r.width*1000,0,1000),y:clamp((event.clientY-r.top)/r.height*600,0,600)}}
  function add(type,x=70+nodes.length*42,y=75+nodes.length*34){
    if(nodes.length>=10)return
    snapshot();const id=++sequence.current
    setNodes(list=>[...list,{id,kind:type,label:kinds[type],x:clamp(x,10,720),y:clamp(y,10,450),w:240,h:120}]);setSelected(id);setKind(type)
    return id
  }
  function start(event,node,mode){
    if(event.button!==0)return
    event.stopPropagation();snapshot();setSelected(node.id)
    gesture.current={mode,id:node.id,start:point(event),node:{...node}}
    canvas.current.setPointerCapture(event.pointerId)
  }
  function draw(event){
    if(event.button!==0||event.target!==event.currentTarget||nodes.length>=10)return
    const p=point(event),id=add(kind,p.x,p.y)
    gesture.current={mode:'resize',id,start:p,node:{x:clamp(p.x,10,720),y:clamp(p.y,10,450),w:140,h:85}}
    canvas.current.setPointerCapture(event.pointerId)
  }
  function move(event){
    const g=gesture.current;if(!g)return
    const p=point(event),dx=p.x-g.start.x,dy=p.y-g.start.y
    setNodes(list=>list.map(node=>node.id!==g.id?node:g.mode==='move'?{...node,x:clamp(g.node.x+dx,0,1000-node.w),y:clamp(g.node.y+dy,0,600-node.h)}:{...node,w:clamp(g.node.w+dx,140,1000-node.x),h:clamp(g.node.h+dy,85,600-node.y)}))
  }
  function finish(event){gesture.current=null;if(canvas.current.hasPointerCapture(event.pointerId))canvas.current.releasePointerCapture(event.pointerId)}
  function keyboard(event,node){
    if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(event.key))return
    event.preventDefault();snapshot()
    const dx=event.key==='ArrowRight'?15:event.key==='ArrowLeft'?-15:0,dy=event.key==='ArrowDown'?15:event.key==='ArrowUp'?-15:0
    setNodes(list=>list.map(n=>n.id!==node.id?n:event.shiftKey?{...n,w:clamp(n.w+dx,140,1000-n.x),h:clamp(n.h+dy,85,600-n.y)}:{...n,x:clamp(n.x+dx,0,1000-n.w),y:clamp(n.y+dy,0,600-n.h)}))
  }
  function save(){
    const url=URL.createObjectURL(new Blob([JSON.stringify({kind:'local-architecture-sketch',version:1,nodes,connections:nodes.slice(1).map((node,i)=>({from:nodes[i].id,to:node.id}))},null,2)],{type:'application/json'}))
    const anchor=document.createElement('a');anchor.href=url;anchor.download='my-system-design.json';anchor.click();setTimeout(()=>URL.revokeObjectURL(url),1000)
  }
  return <div className="system-builder"><p className="builder-hint">{C.hint}</p>
    <div className="builder-tools">{kinds.map((title,i)=><button type="button" key={title} disabled={nodes.length>=10} onClick={()=>add(i)} data-kind={i}>+ {title}</button>)}</div>
    <div ref={canvas} className="builder-canvas" onPointerDown={draw} onPointerMove={move} onPointerUp={finish} onPointerCancel={finish}>
      <svg viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">{nodes.slice(1).map((node,i)=>{const a=nodes[i];return <path key={node.id} d={`M${a.x+a.w/2},${a.y+a.h/2} C${a.x+a.w},${a.y+a.h/2} ${node.x-80},${node.y+node.h/2} ${node.x+node.w/2},${node.y+node.h/2}`}/>})}</svg>
      {!nodes.length&&<div className="builder-empty"><span>+</span><p>{C.title}</p></div>}
      {nodes.map(node=><div key={node.id} className="builder-node" data-kind={node.kind} data-selected={selected===node.id} style={{insetInlineStart:'auto',left:`${node.x/10}%`,top:`${node.y/6}%`,width:`${node.w/10}%`,height:`${node.h/6}%`}}>
        <button type="button" className="builder-node-title" aria-pressed={selected===node.id} onClick={()=>setSelected(node.id)} onPointerDown={event=>start(event,node,'move')} onKeyDown={event=>keyboard(event,node)}>{node.label}</button><span className="builder-node-type">{kinds[node.kind]}</span>
        <button type="button" className="builder-resize" aria-label={`${C.resize}: ${node.label}`} onPointerDown={event=>start(event,node,'resize')} onClick={event=>{if(event.detail!==0)return;snapshot();setNodes(list=>list.map(n=>n.id===node.id?{...n,w:clamp(n.w+20,140,1000-n.x),h:clamp(n.h+15,85,600-n.y)}:n))}}/>
      </div>)}
    </div>
    <div className="builder-actions"><button disabled={!past.length} onClick={()=>{setNodes(past.at(-1));setPast(list=>list.slice(0,-1));setSelected(null)}}>{C.undo}</button><button disabled={!nodes.length} onClick={()=>{snapshot();setNodes([]);setSelected(null)}}>{C.reset}</button><button disabled={!nodes.length} onClick={save}>{C.save}</button></div>
    {selectedNode&&<label className="field-label builder-label">{C.edit}<input maxLength={45} value={selectedNode.label} onChange={event=>setNodes(list=>list.map(n=>n.id===selected?{...n,label:event.target.value}:n))}/></label>}
    <p className="builder-disclosure">{C.local} {C.help}</p>
  </div>
}
export {messages as builderMessages}
