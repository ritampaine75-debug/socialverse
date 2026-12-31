export default async function handler(req,res){
 if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});
 const key=process.env.IMGBB_API_KEY;
 if(!key)return res.status(500).json({error:'IMGBB_API_KEY is not set in Vercel environment variables'});
 const {image,name}=req.body||{};
 if(!image)return res.status(400).json({error:'No image provided'});
 const form=new URLSearchParams();
 form.set('image',image);
 if(name)form.set('name',name.replace(/\.[^.]+$/,''));
 const r=await fetch('https://api.imgbb.com/1/upload?key='+encodeURIComponent(key),{method:'POST',body:form});
 const j=await r.json();
 if(!r.ok||!j.data)return res.status(502).json({error:(j.error&&j.error.message)||'ImgBB upload failed'});
 return res.status(200).json({url:j.data.url,display_url:j.data.display_url,delete_url:j.data.delete_url});
}
