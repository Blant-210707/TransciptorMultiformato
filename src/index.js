export default {
 async fetch(request, env) {
  const url=new URL(request.url);
  if(url.pathname==='/api/transcribe' && request.method==='POST'){
   try {
    const form=await request.formData(); const file=form.get('file');
    if(!file) return json({error:'No se recibió audio.'},400);
    if(file.size>25*1024*1024) return json({error:'El audio supera el límite de 25 MB de este endpoint.'},413);
    const bytes=new Uint8Array(await file.arrayBuffer());
    let binary=''; for(let i=0;i<bytes.length;i+=8192)binary+=String.fromCharCode(...bytes.subarray(i,i+8192));
    const audio= btoa(binary);
    const result=await env.AI.run('@cf/openai/whisper',{audio});
    return json({text:result.text||'',segments:result.segments||[]});
   } catch(e){return json({error:'No se pudo transcribir: '+e.message},500);}
  }
  return env.ASSETS.fetch(request);
 }
};
function json(data,status=200){return new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json;charset=utf-8'}})}
