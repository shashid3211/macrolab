import express,{Request,Response} from 'express';
import dotenv from 'dotenv';
import path from 'path';
import {fileURLToPath} from 'url';
import OpenAI from 'openai';
dotenv.config();
// Load CMS only after dotenv so its server-side configuration is available at module initialization.
const { default: cmsRouter } = await import('./cms');
const __filename=fileURLToPath(import.meta.url),__dirname=path.dirname(__filename);
const app=express(),port=process.env.PORT||3000;
app.use(express.json({limit:'1mb'}));
app.use('/api', cmsRouter);
app.post('/api/contact',(req:Request,res:Response)=>{
 const {fullName,email,phone,category,message}=req.body;
 if(!fullName||!email||!phone||!category||!message)return res.status(400).json({error:'Please provide name, email, mobile number, category and message.'});
 if(!/^[+]?[\d\s()-]{10,16}$/.test(String(phone)))return res.status(400).json({error:'Please provide a valid mobile number.'});
 const referenceId='ML-'+Date.now()+'-'+Math.floor(Math.random()*1000);
 console.log('[MacroLab Enquiry]',{referenceId,fullName,email,phone,category,message,timestamp:new Date().toISOString()});
 return res.json({success:true,referenceId,message:'Your enquiry has been received.'});
});
function resolveAI(){const key=process.env.OPENAI_API_KEY,baseURL=process.env.OPENAI_BASE_URL,model=process.env.OPENAI_MODEL,gemini=process.env.GEMINI_API_KEY;if(key&&key!=='your-api-key'){let fallback='gpt-4o';if(baseURL?.includes('groq'))fallback='llama-3.3-70b-versatile';else if(baseURL?.includes('deepseek'))fallback='deepseek-chat';else if(baseURL?.includes('openrouter'))fallback='openai/gpt-4o';return{client:new OpenAI({apiKey:key,baseURL:baseURL||undefined}),model:model||fallback};}if(gemini)return{client:new OpenAI({apiKey:gemini,baseURL:'https://generativelanguage.googleapis.com/v1beta/openai/'}),model:model||'gemini-2.5-flash'};throw new Error('AI advisor is not configured.');}
app.post('/api/advisor',async(req:Request,res:Response)=>{try{const {query,context,messages}=req.body;if(!query&&(!Array.isArray(messages)||!messages.length))return res.status(400).json({error:'Query or messages are required.'});const {client,model}=resolveAI();const system='You are MacroLab Curriculum Advisor for MacroLab Advanced Programs ONLY. Do not discuss Edverse, schools, school courses, institutes or institutional products. Explain only AI & Cloud DevOps Engineering, AI & Cloud Data Engineering, and Gen & Agentic AI Engineering. Use supplied curriculum context as source of truth. Program duration is six months: five months intensive training and one month E2E project. Do not volunteer pricing; direct visitors to contact MacroLab for fee details. Benefits include 15-day money-back guarantee, hackathon prizes up to ₹75,000 with minimum 80% attendance eligibility, individual mock interviews after every module, profile/resume/job assistance. Never promise a job, placement, certification or unverified batch date. If details are not in the supplied context, say so. Visitor context: '+String(context||'');const msgs:any[]=[{role:'system',content:system}];if(Array.isArray(messages)){for(const m of messages.slice(-16)){if((m.role==='user'||m.role==='assistant')&&typeof m.content==='string')msgs.push({role:m.role,content:m.content.slice(0,5000)});}}else if(query)msgs.push({role:'user',content:String(query).slice(0,5000)});const result=await client.chat.completions.create({model,messages:msgs,temperature:.4,max_tokens:1200});return res.json({success:true,advice:result.choices[0]?.message?.content||'No response returned.'});}catch(e:any){console.error('Advisor error:',e);return res.status(500).json({error:'The curriculum advisor is temporarily unavailable. Please try again or contact MacroLab.'});}});
async function start(){const prod=process.env.NODE_ENV==='production';if(!prod){const{createServer}=await import('vite');const vite=await createServer({server:{middlewareMode:true},appType:'spa'});app.use(vite.middlewares);}else{app.use('/content',express.static(path.join(__dirname,'dist/content'),{etag:false,maxAge:0,setHeaders:r=>{r.setHeader('Cache-Control','no-store, no-cache, must-revalidate, proxy-revalidate');r.setHeader('Pragma','no-cache');r.setHeader('Expires','0');}}));app.use(express.static(path.join(__dirname,'dist')));app.get('*',(_q,r)=>r.sendFile(path.join(__dirname,'dist','index.html')));}app.listen(port,()=>console.log('MacroLab server running on port '+port+' ('+(prod?'production':'development')+')'));}start();
